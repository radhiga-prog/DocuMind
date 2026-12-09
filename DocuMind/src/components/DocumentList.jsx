import React, { useState } from "react";

export default function DocumentList({ files, removeFile }) {

    const [search, setSearch] = useState("");

    const result = files.filter(file =>
        file.name.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div>

            <h3>Document Library</h3>

            <p className="description">
                All your uploaded documents in one place.
            </p>

            <input
                type="text"
                className="form-control search-input mt-4 mb-4"
                placeholder="Search documents..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="table-responsive">

                <table className="table bg-white">

                    <thead>
                        <tr>
                            <th>Document</th>
                            <th>Category</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {result.map(file => (

                            <tr key={file.id}>

                                <td>
                                    <i className="bi bi-file-earmark-pdf text-danger me-2"></i>
                                    {file.name}
                                </td>

                                <td>{file.category}</td>
                                <td>{file.date}</td>
                                <td>
                                    <span className={`tag ${file.status.toLowerCase()}`}>
                                        {file.status}
                                    </span>
                                </td>

                                <td>
                                    <button
                                        className="btn btn-outline-danger btn-sm"
                                        onClick={() => removeFile(file.id)}
                                    >
                                        <i className="bi bi-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {result.length === 0 && (
                        <tr>
                            <td colSpan="5">
                                <div className="empty-state">
                                <img
                                src="/images/document-empty.png"
                                alt="No Documents Found"/>
                                </div>
                            </td>
                        </tr>
                       )}

                    </tbody>
                </table>
            </div>
        </div>
    );
}


