import React, { useState } from "react";

export default function Upload({ uploadFile }) {

    const [selectedFile, setSelectedFile] = useState(null);

    function handleSubmit() {

        if (!selectedFile) {
            alert("Please select a file");
            return;
        }

        uploadFile(selectedFile);

        alert("Document uploaded successfully");

        setSelectedFile(null);
        document.getElementById("documentFile").value = "";

    }

    return (

        <div>

            <h3>Upload Documents</h3>

            <p className="description">
                Add new documents to your workspace.
            </p>

            <div className="upload-container">

                <i className="bi bi-cloud-upload upload-symbol"></i>

                <img
                src="/images/document-upload.png"
                alt="Document Upload"
                className="upload-image"
                />

                <h4>Select Your Document</h4>

                <p>PDF, DOC, DOCX and TXT supported</p>

                <input
                    type="file"
                    id="documentFile"
                    className="form-control"
                    accept=".pdf,.doc,.docx,.txt"
                    onChange={(e) => setSelectedFile(e.target.files[0])}
                />

                {selectedFile && (
                    <p className="mt-3">
                        {selectedFile.name}
                    </p>
                )}

                <button
                    className="btn btn-primary mt-3"
                    onClick={handleSubmit}
                >
                    Upload Now
                </button>

            </div>

        </div>
    );
}

