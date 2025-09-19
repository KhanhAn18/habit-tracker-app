const Reminder = require('../models/Reminder');

exports.createReminder = async (req, res, next) => {
  try {
    const { title, description, dueAt } = req.body;
    const reminder = new Reminder({
      user: req.user.id,
      title,
      description,
      dueAt
    });
    await reminder.save();
    res.status(201).json(reminder);
  } catch (err) { next(err); }
};

exports.getReminders = async (req, res, next) => {
  try {
    const reminders = await Reminder.find({ user: req.user.id }).sort({ dueAt: 1 });
    res.json(reminders);
  } catch (err) { next(err); }
};

exports.getReminder = async (req, res, next) => {
  try {
    const rem = await Reminder.findOne({ _id: req.params.id, user: req.user.id });
    if (!rem) return res.status(404).json({ message: 'Not found' });
    res.json(rem);
  } catch (err) { next(err); }
};

exports.updateReminder = async (req, res, next) => {
  try {
    const data = req.body;
    const rem = await Reminder.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      data,
      { new: true }
    );
    if (!rem) return res.status(404).json({ message: 'Not found' });
    res.json(rem);
  } catch (err) { next(err); }
};

exports.deleteReminder = async (req, res, next) => {
  try {
    const rem = await Reminder.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!rem) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};
