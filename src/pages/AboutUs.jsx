import AboutHero from '../components/About/AboutHero';
import AboutMission from '../components/About/AboutMission';
import AboutContact from '../components/About/AboutContact';

const AboutUs = () => {
    return (
        <div className="min-h-screen bg-page">
            <AboutHero />
            <AboutMission />
            <AboutContact />
        </div>
    );
};

export default AboutUs;
