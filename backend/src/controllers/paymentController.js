import crypto from 'crypto';
import Transaction from '../models/Transaction.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { createPaymentIntent } from '../services/stripeService.js';

const createTxnId = () => `txn_${crypto.randomBytes(8).toString('hex')}`;

export const deposit = asyncHandler(async (req, res) => {
  const { amount, description } = req.body;
  const intent = await createPaymentIntent(amount, 'usd', { userId: String(req.user._id), type: 'deposit' });

  const transaction = await Transaction.create({
    sender: req.user._id,
    amount,
    type: 'deposit',
    status: intent.status === 'succeeded' ? 'Completed' : 'Pending',
    transactionId: createTxnId(),
    stripePaymentIntentId: intent.id,
    description: description || 'Wallet deposit',
  });

  res.status(201).json({
    success: true,
    transaction,
    clientSecret: intent.client_secret,
  });
});

export const withdraw = asyncHandler(async (req, res) => {
  const { amount, description } = req.body;

  const completed = await Transaction.aggregate([
    { $match: { sender: req.user._id, status: 'Completed' } },
    {
      $group: {
        _id: null,
        balance: {
          $sum: {
            $switch: {
              branches: [
                { case: { $eq: ['$type', 'deposit'] }, then: '$amount' },
                { case: { $eq: ['$type', 'withdraw'] }, then: { $multiply: ['$amount', -1] } },
                { case: { $eq: ['$type', 'transfer'] }, then: { $multiply: ['$amount', -1] } },
              ],
              default: 0,
            },
          },
        },
      },
    },
  ]);

  const balance = completed[0]?.balance || 0;
  if (amount > balance) {
    throw new AppError('Insufficient balance', 400);
  }

  const transaction = await Transaction.create({
    sender: req.user._id,
    amount,
    type: 'withdraw',
    status: 'Completed',
    transactionId: createTxnId(),
    description: description || 'Wallet withdrawal',
  });

  res.status(201).json({ success: true, transaction });
});

export const transfer = asyncHandler(async (req, res) => {
  const { receiver, amount, description } = req.body;
  if (String(receiver) === String(req.user._id)) {
    throw new AppError('Cannot transfer to yourself', 400);
  }

  const transaction = await Transaction.create({
    sender: req.user._id,
    receiver,
    amount,
    type: 'transfer',
    status: 'Completed',
    transactionId: createTxnId(),
    description: description || 'Peer transfer',
  });

  res.status(201).json({ success: true, transaction });
});

export const getPaymentHistory = asyncHandler(async (req, res) => {
  const transactions = await Transaction.find({
    $or: [{ sender: req.user._id }, { receiver: req.user._id }],
  })
    .populate('sender receiver', 'name email role')
    .sort({ createdAt: -1 });

  res.json({ success: true, transactions });
});
