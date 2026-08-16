const mongoose = require('mongoose');

const User = mongoose.model('User');

const register = async (req, res) => {

    try {

        const user = new User();

        user.email = req.body.email;
        user.setPassword(req.body.password);

        await user.save();

        res.status(200).json({
            token: user.generateJwt()
        });

    } catch (err) {

        res.status(400).json(err);

    }
};

const login = async (req, res) => {

    try {

        const user = await User.findOne({
            email: req.body.email
        });

        if (!user) {
            return res.status(401).json({
                message: 'Invalid credentials'
            });
        }

        if (!user.validPassword(req.body.password)) {
            return res.status(401).json({
                message: 'Invalid credentials'
            });
        }

        res.status(200).json({
            token: user.generateJwt()
        });

    } catch (err) {

        res.status(400).json(err);

    }
};

module.exports = {
    register,
    login
};