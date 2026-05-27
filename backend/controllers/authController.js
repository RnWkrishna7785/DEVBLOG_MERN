const User = require('../models/User')
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken')
const { sendWelcomeEmail } = require('../utils/email');

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (email && process.env.ADMIN_EMAIL && email.toLowerCase() === process.env.ADMIN_EMAIL.toLowerCase()) {
            return res.status(400).json({ message: "Registration not allowed for this email address." });
        }
         
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "User Already exists" })
        
        const salt = await bcrypt.genSalt(12);
        const hashedPassword = await bcrypt.hash(password, salt);

        user = await User.create({ name, email, password: hashedPassword, role: 'user' });
       
        sendWelcomeEmail(email, name);

        res.status(201).json({ message: 'User registered successfully' });

    } catch (errr) {
        res.status(500).json({ message: errr.message });
    }
}

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (email && process.env.ADMIN_EMAIL && email.toLowerCase() === process.env.ADMIN_EMAIL.toLowerCase()) {
            if (password !== process.env.ADMIN_PASSWORD) {
                return res.status(400).json({ message: 'Invalid Credentials' });
            }

            let adminUser = await User.findOne({ email: email.toLowerCase() });
            
            if (!adminUser) {
                const salt = await bcrypt.genSalt(12);
                const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, salt);
                adminUser = await User.create({
                    name: "Admin",
                    email: email.toLowerCase(),
                    password: hashedPassword,
                    role: "admin"
                });
            } else {
                let updateNeeded = false;
                if (adminUser.role !== "admin") {
                    adminUser.role = "admin";
                    updateNeeded = true;
                }
                const isPasswordSync = await bcrypt.compare(password, adminUser.password);
                if (!isPasswordSync) {
                    const salt = await bcrypt.genSalt(12);
                    adminUser.password = await bcrypt.hash(password, salt);
                    updateNeeded = true;
                }
                if (updateNeeded) {
                    await adminUser.save();
                }
            }

            const token = jwt.sign(
                { id: adminUser._id, role: adminUser.role, name: adminUser.name },
                process.env.JWT_SECRET,
                { expiresIn: '1d' }
            );
            return res.json({
                token,
                user: {
                    id: adminUser._id,
                    name: adminUser.name,
                    email: adminUser.email,
                    role: adminUser.role
                }
            });
        }
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'User not found. Please Signup.' })
        
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) return res.status(400).json({ message: 'Invalid Credentials' })
        
        const token = jwt.sign(
            { id: user._id, role: user.role, name: user.name },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );
        res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } })

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}
