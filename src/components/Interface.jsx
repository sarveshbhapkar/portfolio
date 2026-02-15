import { motion } from 'framer-motion'
import { useState } from 'react'

const Section = (props) => {
    const { children, className } = props;
    return (
        <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className={`py-20 pointer-events-auto ${className}`}
        >
            {children}
        </motion.section>
    );
};

export default function Interface() {
    return (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-y-auto z-10 custom-scrollbar">
            <div className="w-full max-w-6xl mx-auto p-4 md:p-8 flex flex-col min-h-full">

                {/* HERO SECTION */}
                <Section className="min-h-screen flex flex-col justify-center relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                    >
                        <h2 className="text-void-accent font-mono text-sm md:text-base tracking-widest mb-2 border-l-2 border-void-accent pl-3">
                            SYSTEM ONLINE // SILENT SCALER
                        </h2>
                        <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-4 text-white">
                            SARVESH<br /><span className="text-gray-500">BHAPKAR</span>
                        </h1>
                        <p className="text-xl md:text-2xl font-light text-gray-300 max-w-2xl mb-8">
                            Data Engineer | Full Stack | DevOps <br />
                            <span className="text-void-accent tech-glow">"I build the silent engines that scale the digital world."</span>
                        </p>
                    </motion.div>

                    <div className="absolute bottom-10 left-0 w-full flex justify-between items-end text-xs font-mono text-gray-600">
                        <div>SCROLL_FOR_DATA &darr;</div>
                        <div>ID: 281370</div>
                    </div>
                </Section>

                {/* USP / SCALER SECTION */}
                <Section className="grid md:grid-cols-3 gap-8 text-center text-white">
                    {[
                        { title: "Processing Millions", desc: "Optimizing enterprise data pipelines within the Azure ecosystem." },
                        { title: "Full-Cycle Execution", desc: "Building apps from raw database schemas to production-ready UIs." },
                        { title: "Silent Stability", desc: "Automating deployments to ensure 99.9% system uptime." }
                    ].map((usp, index) => (
                        <div key={index} className="p-6 border border-gray-800 bg-gray-900/40 hover:border-void-accent transition-colors">
                            <h3 className="text-void-accent font-bold text-lg mb-2">{usp.title}</h3>
                            <p className="text-gray-400 text-sm">{usp.desc}</p>
                        </div>
                    ))}
                </Section>

                {/* ARSENAL / SKILLS */}
                <Section>
                    <h3 className="text-2xl font-bold mb-8 border-b border-gray-800 pb-2 flex items-center text-white">
                        <span className="w-3 h-3 bg-void-accent mr-3 animate-pulse"></span>
                        THE ARSENAL
                    </h3>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* DATA */}
                        <div>
                            <h4 className="text-void-accent font-mono text-sm mb-4 border-l-2 border-void-accent pl-2">DATA_CORE</h4>
                            <div className="flex flex-wrap gap-2">
                                {['Python', 'SAP BW', 'Azure Data Factory', 'Databricks', 'MySQL', 'MongoDB', 'NumPy', 'Pandas'].map((tech) => (
                                    <span key={tech} className="px-2 py-1 bg-void-gray border border-gray-800 text-xs text-gray-300 hover:border-void-accent hover:text-void-accent transition-colors">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* FULL STACK */}
                        <div>
                            <h4 className="text-white font-mono text-sm mb-4 border-l-2 border-gray-600 pl-2">FULL_STACK</h4>
                            <div className="flex flex-wrap gap-2">
                                {['Java (Spring, Thymeleaf)', 'React', 'Redux', 'Angular', 'Node.js', 'Express', 'JavaScript', 'HTML5', 'Bootstrap'].map((tech) => (
                                    <span key={tech} className="px-2 py-1 bg-void-gray border border-gray-800 text-xs text-gray-300 hover:border-white hover:text-white transition-colors">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* INFRASTRUCTURE */}
                        <div>
                            <h4 className="text-void-accent2 font-mono text-sm mb-4 border-l-2 border-void-accent2 pl-2">INFRASTRUCTURE</h4>
                            <div className="flex flex-wrap gap-2">
                                {['Azure DevOps', 'Git', 'GitHub', 'Firebase', 'Netlify', 'Render'].map((tech) => (
                                    <span key={tech} className="px-2 py-1 bg-void-gray border border-gray-800 text-xs text-gray-300 hover:border-void-accent2 hover:text-void-accent2 transition-colors">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* DESIGN / IOT */}
                        <div>
                            <h4 className="text-purple-500 font-mono text-sm mb-4 border-l-2 border-purple-500 pl-2">DESIGN_IOT</h4>
                            <div className="flex flex-wrap gap-2">
                                {['Figma', 'Canva', 'Arduino'].map((tech) => (
                                    <span key={tech} className="px-2 py-1 bg-void-gray border border-gray-800 text-xs text-gray-300 hover:border-purple-500 hover:text-purple-500 transition-colors">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </Section>

                {/* LOGS / EXPERIENCE */}
                <Section>
                    <h3 className="text-2xl font-bold mb-12 border-b border-gray-800 pb-2 text-right text-white">
                        THE LOGS // DATA_STREAM
                    </h3>

                    <div className="space-y-12 border-l border-gray-800 pl-8 ml-4 relative">
                        {/* ITEM 1 */}
                        <div className="relative">
                            <div className="absolute -left-[37px] top-1 w-4 h-4 rounded-full bg-void-accent shadow-[0_0_10px_#00f3ff]"></div>
                            <h4 className="text-xl font-bold text-white">Associate Consultant</h4>
                            <p className="text-void-accent font-mono text-sm mb-2">thyssenkrupp Materials Services | Nov 2025 - Present</p>
                            <p className="text-gray-400 max-w-xl">
                                Focus on SAP BW extraction, modeling, and large-scale reporting.
                            </p>
                        </div>

                        {/* ITEM 2 */}
                        <div className="relative">
                            <div className="absolute -left-[37px] top-1 w-4 h-4 rounded-full bg-gray-800 border-2 border-gray-600"></div>
                            <h4 className="text-xl font-bold text-gray-300">Full Stack Developer Intern</h4>
                            <p className="text-gray-500 font-mono text-sm mb-2">Kirabiz | Feb 2024 - June 2024</p>
                        </div>
                    </div>
                </Section>

                {/* ARCHITECTURE / EDUCATION */}
                <Section>
                    <h3 className="text-2xl font-bold mb-8 border-b border-gray-800 pb-2 flex items-center text-white">
                        <span className="w-3 h-3 bg-gray-600 mr-3"></span>
                        ARCHITECTURE // ACADEMICS
                    </h3>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="p-6 bg-gray-900/20 border border-gray-800">
                            <h4 className="text-lg font-bold text-white mb-1">Master of Computer Applications (MCA)</h4>
                            <p className="text-gray-500 font-mono text-sm">TIMSCDR | 2024</p>
                        </div>
                        <div className="p-6 bg-gray-900/20 border border-gray-800">
                            <h4 className="text-lg font-bold text-white mb-1">BSc IT</h4>
                            <p className="text-gray-500 font-mono text-sm">Elphinstone College | 2022</p>
                        </div>
                    </div>
                </Section>

                {/* UPLINK / CONTACT */}
                <Section className="py-20 pointer-events-auto">
                    <h3 className="text-2xl font-bold mb-8 border-b border-gray-800 pb-2 flex items-center text-white">
                        <span className="w-3 h-3 bg-void-accent mr-3 animate-pulse"></span>
                        UPLINK
                    </h3>

                    <div className="grid md:grid-cols-2 gap-8 text-sm">
                        <div className="space-y-4">
                            <div>
                                <h4 className="text-gray-500 font-mono mb-1">CURRENT_LOCATION</h4>
                                <p className="text-white text-lg">Mumbai, India</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <h4 className="text-gray-500 font-mono mb-1">ELECTRONIC_MAIL</h4>
                                <a href="mailto:sarveshbhapkar100@gmail.com" className="text-white text-lg hover:text-void-accent transition-colors">
                                    sarveshbhapkar100@gmail.com
                                </a>
                            </div>
                            <div>
                                <h4 className="text-gray-500 font-mono mb-1">NEURAL_NET_LINK</h4>
                                <a href="https://www.linkedin.com/in/sarvesh-bhapkar" target="_blank" rel="noopener noreferrer" className="text-void-accent hover:text-white transition-colors">
                                    www.linkedin.com/in/sarvesh-bhapkar
                                </a>
                            </div>
                        </div>
                    </div>
                </Section>

                <footer className="py-10 text-center text-gray-600 text-xs font-mono">
                    SYSTEM_VERSION_3.0 // SILENT_SCALER
                </footer>
            </div>
        </div>
    )
}
