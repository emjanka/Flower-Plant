import '../App.css';
import bee from '../images/bee.jpg';
import butterfly from '../images/butterfly.jpg';
import leaves from '../images/leaves.jpg';


export default function About() {
  return (
    <div className="about-page">
      <h1>About Us</h1>

      <div className="about-section">
        <img src={bee} alt="bee" className="about-image" />
        <p className="about-description">
          Welcome to the Flower Plant App! This website is designed for plant lovers, gardeners, hobbyists, and anyone curious about the wonderful world of plants. Whether you are just starting your first small garden or you’ve been growing plants for years, our platform is here to support, guide, and inspire you every step of the way. Here, you can explore different types of plants, learn about their unique characteristics, and discover how to care for them properly. Our goal is to make plant knowledge easy to understand and accessible to everyone. With helpful information and simple tools, the Flower Plant App helps you grow your confidence, expand your collection, and enjoy the rewarding experience of nurturing your own thriving garden.
        </p>
      </div>

      <div className="about-section reverse">
        <img src={butterfly} alt="butterfly" className="about-image" />
        <p className="about-description">
          Explore a wide variety of plants, each with detailed information to help you care for them successfully. You can view essential details such as the common name, scientific name, watering needs, light preferences, and soil requirements, making it easier to choose the right plants for your space and lifestyle. The app also allows you to add your own plants and organize them in your personal collection. Keep track of what you’re growing, monitor their care needs, and build your own digital garden library. With the easy-to-use search bar, you can quickly find specific plants or discover new ones in just seconds.
        </p>
      </div>

      <div className="about-section">
        <img src={leaves} alt="plant" className="about-image" />
        <p className="about-description">
          Keeping track of your plants and understanding their specific care needs can sometimes feel overwhelming, especially when every plant requires something a little different. From watering schedules to sunlight and soil conditions, there’s a lot to remember. This app makes the process simple, interactive, and enjoyable. It brings all the important information together in one convenient place, helping you stay organized and confident in caring for your plants. With easy access to plant details and your own personal collection, exploring new plants and maintaining your garden becomes a smooth and rewarding experience.
        </p>
      </div>
    </div>
  );
}