import User from '../models/userModel.js';

// GET api
export const getUser = async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: "Error fetching user", error });
    }
};

// POST api 
export const createUser = async (req, res) => {
    try {
        const user = new User(req.body);
        const result = await user.save();
        res.status(201).json({
            message: "user created successfully",
            data: result
        });
    } catch (error) {
        res.status(500).json({ message: "Error creating user", error });
    }
}

// PUT api

export const updateUserPut = async (req, res) => {
    try {
        const { id } = req.paramas;
        const updatedUser = await User.findByIdAndUpdate(id, req.body, {
            new: true,
            overwrite: true
        })
        res.status(201).json({
            message: "user updated successfully",
            data: updatedUser
        });
    } catch (error) {
        res.status(500).json({ message: "Error updating user", error });
    }
};

// PATCH api

export const updateUserPatch = async (req, res) => {
    try {
        const { id } = req.paramas;
        const updatedUser = await User.findByIdAndUpdate(id, req.body, {
            new: true
        });
        res.status(201).json({
            message: "user updated successfully",
            data: updatedUser
        });
    } catch (error) {
        res.status(500).json({ message: "Error updating user", error });
    }
};

// DELETE api

export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const deleteUser = await User.findByIdAndDelete(id);

        if(!deleteUser){
            return res.status(404).json({
                message : "User not found"
            });
        }

        res.json({
            message : "user Deleted successfully",
            data : deleteUser
        })
    } catch (error) {
        res.status(500).json({ message: "Error deleteing user", error });
    }
}