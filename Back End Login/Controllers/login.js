import Users from '../Schemas/userModel.js';

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Match by either email or Fname
        const user = await Users.findOne({
            $or: [{ email }, { Fname: email }]
        });

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        if (user.password !== password) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        res.status(200).json({ success: true, message: 'Login successful', user });
    } catch (err) {
        console.error('Login Error:', err);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};
