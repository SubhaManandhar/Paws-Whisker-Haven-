import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <h1>About Paws & Whisker Haven</h1>
          <p>Dedicated to providing exceptional care for your beloved pets</p>
        </div>
      </section>

      <section className="about-content">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <h2>Our Story</h2>
              <p>
                Founded in 2020 by a team of passionate pet lovers, Paws & Whisker Haven 
                began with a simple mission: to provide the same level of care and attention 
                to your pets that we would give to our own family members.
              </p>
              <p>
                We understand that pets are not just animals – they're beloved family members 
                who deserve the best care possible. That's why we've built a team of trained, 
                insured, and passionate caregivers who treat every pet with love and respect.
              </p>
              <p>
                From daily walks to emergency vet visits, we're here to support you and your 
                furry friends through every stage of their lives.
              </p>
            </div>
            <div className="about-image">
              <img 
                src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=500&h=400&fit=crop" 
                alt="Pet care team"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mission-values">
        <div className="container">
          <h2>Our Mission & Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">❤️</div>
              <h3>Compassionate Care</h3>
              <p>We treat every pet with the love and attention they deserve, ensuring they feel safe and comfortable in our care.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🛡️</div>
              <h3>Safety First</h3>
              <p>All our staff are trained in pet safety and first aid. We maintain the highest standards of care and security.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Trust & Reliability</h3>
              <p>We build lasting relationships with our clients based on trust, transparency, and consistent quality service.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌟</div>
              <h3>Excellence</h3>
              <p>We continuously strive to exceed expectations and provide the best possible experience for pets and their owners.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="container">
          <h2>Meet Our Team</h2>
          <div className="team-grid">
            <div className="team-member">
              <img 
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face" 
                alt="Sarah Johnson"
              />
              <h4>Sarah Johnson</h4>
              <p className="role">Founder & Head of Operations</p>
              <p>Certified Pet Care Professional with 10 years of experience in animal care and behavior.</p>
            </div>
            <div className="team-member">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face" 
                alt="Mike Chen"
              />
              <h4>Mike Chen</h4>
              <p className="role">Senior Pet Caregiver</p>
              <p>Veterinary technician with specialized training in pet nutrition and emergency care.</p>
            </div>
            <div className="team-member">
              <img 
                src="https://images.unsplash.com/photo-1494790108755-2616b612b44c?w=300&h=300&fit=crop&crop=face" 
                alt="Emily Davis"
              />
              <h4>Emily Davis</h4>
              <p className="role">Pet Behavior Specialist</p>
              <p>Certified animal behaviorist specializing in training and behavioral modification.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="certifications">
        <div className="container">
          <h2>Certifications & Insurance</h2>
          <div className="cert-grid">
            <div className="cert-item">
              <h4>🏆 Certified Pet Care Professionals</h4>
              <p>All staff members are certified through the National Association of Professional Pet Sitters.</p>
            </div>
            <div className="cert-item">
              <h4>🛡️ Fully Insured & Bonded</h4>
              <p>We carry comprehensive liability insurance and bonding for your peace of mind.</p>
            </div>
            <div className="cert-item">
              <h4>🚑 Pet First Aid Certified</h4>
              <p>Our team is trained in pet first aid and CPR by the American Red Cross.</p>
            </div>
            <div className="cert-item">
              <h4>✅ Background Checked</h4>
              <p>All employees undergo thorough background checks and reference verification.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
