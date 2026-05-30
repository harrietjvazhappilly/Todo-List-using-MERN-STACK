const Activity = require('../models/activity');

const createActivity = (req, res) => {
    Activity.create({
        activityId: req.body.activityId,
        todo_description: req.body.todo_description
    })
    .then((data) => {
        res.status(201).send('New activity created successfully');
    })
    .catch((err) => {
        res.status(400).json({ error: err.message });
    });
};
const getActivities = (req, res) => {
    Activity.find()
    .then((data) => {
        res.status(200).json(data);
    })
    .catch((err) => {
        res.status(400).json({ error: err.message });
    });
};
const deleteActivity = (req, res) => {
    Activity.findOneAndDelete(
        { activityId: req.params.id }
    )
    .then((data) => {
        res.send( 'Activity deleted successfully' );
    })
    .catch((err) => {
        res.send({ err });
    });
};

module.exports = { createActivity, getActivities, deleteActivity };