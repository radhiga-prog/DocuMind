import React from "react";

export default function Home({ files }) {

    const total = files.length;

    const completed = files.filter(
        file => file.status === "Completed"
    ).length;

    const pending = files.filter(
        file => file.status === "Pending"
    ).length;

    const cards = [
        {
            title: "Total Documents",
            value: total,
            icon: "bi-files"
        },
        {
            title: "Completed",
            value: completed,
            icon: "bi-check-circle"
        },
        {
            title: "Pending",
            value: pending,
            icon: "bi-hourglass-split"
        }
    ];

    return (

        <div>

            <h3>Overview</h3>

            <p className="description">
                Your document activity at a glance.
            </p>

            <div className="row g-4 mt-2">

                {cards.map(card => (

                    <div className="col-md-4" key={card.title}>

                        <div className="stat-card">

                            <i className={`bi ${card.icon}`}></i>

                            <p>{card.title}</p>

                            <h2>{card.value}</h2>

                        </div>

                    </div>

                ))}

            </div>

            <div className="recent-box mt-4">

                <h5>Recently Added Documents</h5>

                
            {files.length > 0 ? (

                files.slice(-4).reverse().map(file => (

                    <div className="recent-item" key={file.id}>

                    <div className="file-icon">
                        <i className="bi bi-file-earmark-text"></i>
                    </div>

                    <div className="file-info">
                    <h6>{file.name}</h6>
                    <small>{file.category}</small>
                    </div>

                    <span className={`tag ${file.status.toLowerCase()}`}>
                        {file.status}
                    </span>
                    </div>
                    ))
                    ) : (
                        <p className="text-muted mt-3">
                            No documents added yet. Upload your first document.
                        </p>

                        )}
                </div>

            {/* New Image Section */}
            <div className="processing-banner mt-4">

                <div className="processing-text">
                    <h4>Smart Document Processing</h4>
                    <p>
                        Upload, manage and extract information
                        from your documents easily.
                    </p>
                </div>

                <div className="processing-image">
                    <img
                        src="/images/document-dashboard.png"
                        alt="Document Processing"
                    />
                </div>

            </div>

        </div>
    );
}
