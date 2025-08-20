/* GET 'home' page */
const homelist = (req, res) => {
res.render('index', { title: 'Deviprasad 23EG107E17' });
};
/* GET 'Location info' page */
const locationInfo = (req, res) => {
res.render('index', { title: 'Deviprasad 23EG107E17' });
};
/* GET 'Add review' page */
const addReview = (req, res) => {
res.render('index', { title: 'Add review' });
};
module.exports = {
homelist,
locationInfo,
addReview
};