const mongoose = require('mongoose');
const cities = require('./cities');
const {places, descriptors} = require('./seedHelpers');
const Campground = require('../models/campground')

mongoose.connect('mongodb://127.0.0.1:27017/new-camp')
.then(() => {

	console.log("connected!!")
})
.catch(err => {
	console.log("heres error!!")
	console.log(err)
});

const sample = array => array[Math.floor(Math.random() * array.length)];

const seedDB = async () => {
	await Campground.deleteMany({});

	for (let i = 0; i < 50; i++){
		const random1000 = Math.floor(Math.random() * 1000);
		const price = Math.floor(Math.random() * 20) + 10;
		const camp = new Campground({
			location: `${cities[random1000].city}, ${cities[random1000].state}`,
			title: `${sample(descriptors)} ${sample(places)}`,
			image: 'https://image.unsplash.com/photos/483251',
			description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere laboriosam dignissimos, obcaecati veritatis cum fugit illum sapiente! Tempore dolore ad mollitia, suscipit, magni cumque eveniet repellat dolorem debitis commodi dignissimos',
			price
		})
		await camp.save();
	}
}
seedDB().then(() => {
	mongoose.connection.close();
})
//https://source.unsplash.com/collections/483251