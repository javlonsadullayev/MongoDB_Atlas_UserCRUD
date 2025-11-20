const { globalError, ClientError } = require("shokhijakhon-error-handler");
const UserModel = require("../models/User.model");

module.exports = {
    async GET_ALL_USERS(req, res) {
        try {
            const allUsers = await UserModel.find();
            return res.json(allUsers);
        } catch (err) {
            return globalError(err, res);
        }
    },
    async CREATE_USER(req, res) {
        try {
            const newUser = req.body;
            const insertUser = await UserModel.create(newUser);
            return res.status(201).json({ message: "User successfully created", status: 201, id: insertUser._id });
        } catch (err) {
            return globalError(err, res);
        }
    },
    async GET_ONE_USER(req, res) {
        try {
            const { id } = req.params;
            const findUser = await UserModel.findById(id);
            if (!findUser) throw ClientError("User not found", 404);
            return res.json(findUser);
        } catch (err) {
            return globalError(err, res);
        }
    },
    async UPDATE_USER(req, res) {
        try {
            const { id } = req.params;
            const findUser = await UserModel.findById(id);
            if (!findUser) throw ClientError("User not found", 404);
            const updateData = req.body;
            await UserModel.findByIdAndUpdate(id, updateData);
            return res.json({ message: 'User successfully updated', status: 200 });
        } catch (err) {
            return globalError(err, res);
        }
    },
    async DELETE_USER(req, res) {
        try {
            const { id } = req.params;
            const findUser = await UserModel.findById(id);
            if (!findUser) throw ClientError("User not found", 404);
            await UserModel.findOneAndDelete(id);
            return res.json({ message: 'User successfully deleted!', status: 200 });
        } catch (err) {
            return globalError(err, res);
        }
    },

    async REGISTER(req, res) {
        try {
            const { username, first_name, last_name, age, gender, email, password } = req.body;
            const newUser = await UserModel.create({
                username,
                first_name,
                last_name,
                age,
                gender,
                email,
                password, 
            });
            return res.status(201).json({ message: "User successfully registered", status: 201, id: newUser._id });
        } catch (err) {
            return globalError(err, res);
        }
    },

    async LOGIN(req, res) {
        try {
            const { email, password } = req.body;
            const user = await UserModel.findOne({ email });
            if (!user) throw ClientError("User not found", 404);
            if (user.password !== password) throw ClientError("Invalid credentials", 401); 

            return res.json({ message: "Login successful", status: 200 });
        } catch (err) {
            return globalError(err, res);
        }
    }
};