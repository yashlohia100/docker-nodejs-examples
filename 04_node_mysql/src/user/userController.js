import { User } from './userModel.js';

export const getAllUsers = async (req, res) => {
  const users = await User.findAll();

  res.status(200).json({
    status: 'success',
    numDocuments: users.length,
    users,
  });
};

export const createUser = async (req, res) => {
  const { name, email, password } = req.body;

  const user = await User.create({
    name,
    email,
    password,
  });

  res.status(201).json({
    status: 'success',
    user,
  });
};
