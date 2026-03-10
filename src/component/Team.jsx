import React from "react";

const members = [
  {
    name: "John Carter",
    role: "Lead Architect",
    img: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Emma Stone",
    role: "Interior Designer",
    img: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "Michael Lee",
    role: "Project Manager",
    img: "https://randomuser.me/api/portraits/men/55.jpg"
  }
];

const Team = () => {
  return (
    <section className="team">

      <h2>Our Team</h2>

      <div className="team-grid">

        {members.map((member, index) => (

          <div className="team-card" key={index}>
            <img src={member.img} alt="" />
            <h3>{member.name}</h3>
            <p>{member.role}</p>
          </div>

        ))}

      </div>

    </section>
  );
};

export default Team;