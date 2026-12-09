import React from "react";

export default function Sidebar({ page, setPage }) {

    const menus = [
        { name: "Home", icon: "bi-house-door" },
        { name: "Documents", icon: "bi-folder2-open" },
        { name: "Upload", icon: "bi-cloud-arrow-up" }
    ];

    return (

        <div className="sidebar">

            <h3 className="brand">
                <i className="bi bi-cpu"></i> DocuMind
            </h3>

            <p className="side-title">MAIN MENU</p>

            {menus.map(item => (

                <div
                    key={item.name}
                    className={`side-link ${page === item.name ? "selected" : ""}`}
                    onClick={() => setPage(item.name)}
                >
                    <i className={`bi ${item.icon}`}></i>
                    {item.name}
                </div>

            ))}

            <div className="sidebar-bottom">
                <i className="bi bi-shield-check"></i>
                Smart Document Platform
            </div>

        </div>
    );
}

