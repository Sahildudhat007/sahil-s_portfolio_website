import React from 'react'

import TechnicalSkills from './TechnicalSkills';
import SoftSkills from './SoftSkills';

// css
import "./skills.css"

function Skills() {
    return (
        <>
            <section className="skills section" id="skills">
                <h2 className="section__title">Skills</h2>
                <span className="section__subtitle">Technical Lvl</span>
                <div className="skills__container container grid">
                    <TechnicalSkills />
                    <SoftSkills />
                </div>
            </section>
        </>
    )
}

export default Skills