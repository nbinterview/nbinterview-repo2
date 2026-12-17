import express from 'express';
import { z } from 'zod';
import Expense from '../models/expense.js';
import { AppError } from '../middleware/errorHandler.js';

const router = express.Router();

const CATEGORIES = ['Food', 'Transport', 'Utilities', 'Entertainment', 'Shopping', 'Other'];



const createExpenseSchema = z.object({
  title: z
    .string({ required_error: 'Title is required' })
    .trim()
    .min(2, 'Title cannot be empty')
    .max(100, 'Title must be 100 characters or fewer'),
  amount: z
    .number({
      required_error: 'Amount is required',
      invalid_type_error: 'Amount must be a number',
    })
    .positive('Amount must be greater than 0'),
  category: z.enum(CATEGORIES, {
    errorMap: () => ({ message: `Category was invalid` }),
  }),
  date: z
    .string({ required_error: 'Date is required' })
    .refine((val) => !Number.isNaN(Date.parse(val)), {
      message: 'Invalid date format (expected YYYY-MM-DD or ISO string)',
    }),
});


router.get('/stats', async (req, res, next) => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    console.log('-------------startOfMonth', startOfMonth, endOfMonth);

    const monthResult = await Expense.aggregate([
      { $match: { date: { $gte: startOfMonth, $lte: endOfMonth } } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);

    console.log('monthResult', monthResult);

    const categoryBreakdown = await Expense.aggregate([
      { $group: { _id: '$category', total: { $sum: '$amount' } } },
      { $project: { _id: 0, category: '$_id', total: 1 } },
      { $sort: { total: -1 } },
    ]);
    
    console.log('-------------categoryBreakdown', categoryBreakdown);

    res.status(200).json({
      thisMonthTotal: monthResult[0]?.total || 0,
      topCategory: categoryBreakdown[0] || { category: 'None', total: 0 },
      categoryBreakdown,
    });
  } catch (error) {
    next(error);
  }
});

router.get('/summary', async (req, res, next) => {

  console.log('--------------req.query summary', req.query);
  try {
    const { month } = req.query;

    if (!month || !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
      throw new AppError('Query parameter "month" is required in YYYY-MM format (e.g., 2026-12)', 400);
    }

    const [year, monthNum] = month.split('-').map(Number);
    const startDate = new Date(Date.UTC(year, monthNum - 1, 1, 0, 0, 0));
    const endDate = new Date(Date.UTC(year, monthNum, 1, 0, 0, 0));

    console.log('year, monthNum', year, monthNum, startDate, endDate);

    const [result] = await Expense.aggregate([
      {
        $match: {
          date: { $gte: startDate, $lt: endDate },
        },
      },
      {
        $facet: {
          overall: [
            {
              $group: {
                _id: null,
                total: { $sum: '$amount' },
              },
            },
          ],
          byCategory: [
            {
              $group: {
                _id: '$category',
                total: { $sum: '$amount' },
              },
            },
            {
              $project: {
                _id: 0,
                category: '$_id',
                total: 1,
              },
            },
            { $sort: { total: -1 } },
          ],
        },
      },
    ]);

    console.log('------------result', result);

    const total = result.overall[0]?.total || 0;
    const totalPerCategory = result.byCategory || [];

    console.log('total, totalPerCategory', total, totalPerCategory);

    res.status(200).json({
      success: true,
      month,
      total,
      totalPerCategory,
    });
  } catch (error) {
    next(error);
  }
});

router.get('/', async (req, res, next) => {

  console.log('------------req.query get data', req.query);
  try {
    const { category, startDate, endDate, page = 1, limit = 5 } = req.query;
    const query = {};

    if (category && category !== 'All') {
      query.category = category;
    }

    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        query.date.$lte = end;
      }
    }

    console.log('query-------', query);

    const skip = (Number(page) - 1) * Number(limit);
    const totalRecords = await Expense.countDocuments(query);
    const expenses = await Expense.find(query)
      .sort({ date: -1 })
      .skip(skip)
      .limit(Number(limit));

      console.log('expenses------------', expenses, totalRecords, skip);

    res.status(200).json({
      expenses,
      totalPages: Math.ceil(totalRecords / Number(limit)) || 1,
      currentPage: Number(page),
      totalRecords,
    });
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {

  console.log('----------req.body', req.body);
  try {
    const validatedData = createExpenseSchema.parse(req.body);
    const newExpense = await Expense.create(validatedData);

    console.log('--------validatedData', validatedData, newExpense);

    res.status(201).json({
      success: true,
      data: newExpense,
    });
  } catch (error) {
    next(error);
  }
});

router.put('/:id', async (req, res, next) => {

  console.log('-------------req.params.id, req.body', req.params.id, req.body);
  try {
    const updated = await Expense.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) throw new AppError('Expense not found', 404);
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
});


router.delete('/:id', async (req, res, next) => {

  console.log('----------- delete req.params', req.params);
  try {
    const deleted = await Expense.findByIdAndDelete(req.params.id);
    if (!deleted) throw new AppError('Expense not found', 404);
    res.status(200).json({ success: true, message: 'Expense deleted' });
  } catch (error) {
    next(error);
  }
});

export default router;
