import React from "react";

export default function Header() {

    return (
        <div className="header">

            <div>
                <h4>Document Workspace</h4>
                <p>Manage and organize your documents</p>
            </div>

            <div className="user-profile">

                <i className="bi bi-bell"></i>

                <span className="user-circle">
                    A
                </span>

                <div>
                    <strong>Admin</strong>
                    <small className="d-block text-muted">
                        Administrator
                    </small>
                </div>

            </div>

        </div>
    );
}

