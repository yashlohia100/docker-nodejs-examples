import { getCache, setCache } from '../cache/cacheService.js';
import { User } from './userModel.js';

export const getAllUsers = async (req, res) => {
  const users = await User.find();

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

export const getUser = async (req, res, next) => {
  const { userId } = req.params;
  const cacheKey = `user:${userId}`;

  // Check if the user exists in cache
  const cachedUser = await getCache(cacheKey);
  if (cachedUser) {
    return res.status(200).json({
      status: 'success',
      source: 'cache',
      user: cachedUser,
    });
  }

  // If user does not exist in cache, then retrieve user from database
  const user = await User.findById(userId);
  if (!user) {
    return next(new Error('No user found with that id.'));
  }

  // Set user in cache for future requests
  await setCache(cacheKey, user, 30);

  res.status(200).json({
    status: 'success',
    source: 'database',
    user,
  });
};
