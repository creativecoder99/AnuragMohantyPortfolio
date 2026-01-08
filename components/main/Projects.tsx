import React from "react";
import ProjectCard from "../sub/ProjectCard";

const Projects = () => {
    return (
        <div
            className="flex flex-col items-center justify-center py-20"
            id="projects"
        >
            <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20">
                My Projects
            </h1>
            <div className="h-full w-full flex flex-col md:flex-row gap-10 px-10">
                <ProjectCard
                    src="/traveltrove.png"
                    title="TravelTrove - Travel Booking Platform"
                    description="A comprehensive travel booking platform built with modern web technologies, featuring hotel bookings, flight reservations, and tour packages."
                />
                <ProjectCard
                    src="/schoolmanagement.png"
                    title="School Management System"
                    description="A complete school management solution with student enrollment, attendance tracking, grade management, and administrative tools."
                />
                <ProjectCard
                    src="/online voting.png"
                    title="Online Voting System"
                    description="A secure and user-friendly online voting platform designed for elections, polls, and organizational decision-making processes."
                />
            </div>
        </div>
    );
};

export default Projects;