import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Home from "./components/Home";
import DocumentList from "./components/DocumentList";
import Upload from "./components/Upload";
import "./App.css";

function App() {

    const [page, setPage] = useState("Home");

    const [files, setFiles] = useState([
        {
            id: 1,
            name: "Annual Report.pdf",
            category: "Reports",
            date: "28 Nov 2026",
            status: "Completed"
        },
        {
            id: 2,
            name: "Employee Details.docx",
            category: "Documents",
            date: "27 Nov 2026",
            status: "Pending"
        },
        {
            id: 3,
            name: "Invoice 2026.pdf",
            category: "Finance",
            date: "26 Nov 2026",
            status: "Completed"
        }
    ]);

    function uploadFile(file) {

        const newFile = {
            id: Date.now(),
            name: file.name,
            category: "Documents",
            date: new Date().toLocaleDateString(),
            status: "Pending"
        };

        setFiles([...files, newFile]);
    }

    function removeFile(id) {
        setFiles(files.filter(file => file.id !== id));
    }

    return (
        <div className="layout">

            <Sidebar page={page} setPage={setPage} />

            <div className="main">

                <Header />

                <div className="content">

                    {page === "Home" &&
                        <Home files={files} />
                    }

                    {page === "Documents" &&
                        <DocumentList
                            files={files}
                            removeFile={removeFile}
                        />
                    }

                    {page === "Upload" &&
                        <Upload uploadFile={uploadFile} />
                    }

                </div>

            </div>

        </div>
    );
}

export default App;
