import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseclient";

function ProfilePage() {
    const navigate = useNavigate();

    const [profile, setProfile] = useState(null);
    const [departmentName, setDepartmentName] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        phone_number: "",
    });

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        setLoading(true);
        setError("");

        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
            navigate("/login");
            return;
        }

        const { data, error } = await supabase
            .from("users")
            .select("*")
            .eq("auth_user_id", user.id)
            .single();

        if (error) {
            setError(error.message);
            setLoading(false);
            return;
        }

        setProfile(data);

        setFormData({
            first_name: data.first_name || "",
            last_name: data.last_name || "",
            phone_number: data.phone_number || "",
        });

        if (data.department_id) {
            const { data: department } = await supabase
                .from("department")
                .select("department_name")
                .eq("department_id", data.department_id)
                .single();

            if (department) {
                setDepartmentName(department.department_name);
            }
        }

        setLoading(false);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });

        setMessage("");
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);
        setMessage("");
        setError("");

        const { error } = await supabase
            .from("users")
            .update({
                first_name: formData.first_name,
                last_name: formData.last_name,
                phone_number: formData.phone_number,
            })
            .eq("user_id", profile.user_id);

        if (error) {
            setError(error.message);
            setSaving(false);
            return;
        }

        setProfile({
            ...profile,
            ...formData,
        });

        setMessage("Profile updated successfully.");
        setSaving(false);
    };

    if (loading) {
        return <div style={{ padding: "40px" }}>Loading profile...</div>;
    }

    if (!profile) {
        return <div style={{ padding: "40px" }}>Profile not found.</div>;
    }

    return (
        <div
            style={{
                minHeight: "100vh",
                padding: "40px 20px",
                background: "#f8fafc",
                fontFamily: "Arial, sans-serif",
            }}
        >
            <div
                style={{
                    maxWidth: "700px",
                    margin: "0 auto",
                    background: "#ffffff",
                    padding: "35px",
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                }}
            >
                <Link to="/">← Back</Link>

                <h1>My Profile</h1>

                <p>
                    View and update your personal information.
                </p>

                {error && (
                    <div
                        style={{
                            padding: "12px",
                            marginBottom: "15px",
                            background: "#fef2f2",
                            color: "#b91c1c",
                        }}
                    >
                        {error}
                    </div>
                )}

                {message && (
                    <div
                        style={{
                            padding: "12px",
                            marginBottom: "15px",
                            background: "#f0fdf4",
                            color: "#166534",
                        }}
                    >
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <label>First Name</label>
                    <input
                        name="first_name"
                        value={formData.first_name}
                        onChange={handleChange}
                    />

                    <label>Last Name</label>
                    <input
                        name="last_name"
                        value={formData.last_name}
                        onChange={handleChange}
                    />

                    <label>Phone Number</label>
                    <input
                        name="phone_number"
                        value={formData.phone_number}
                        onChange={handleChange}
                    />

                    <label>Corporate Email</label>
                    <input
                        value={profile.corporate_email || ""}
                        disabled
                    />

                    <label>Department</label>
                    <input
                        value={departmentName}
                        disabled
                    />

                    <label>System Role</label>
                    <input
                        value={profile.system_role || ""}
                        disabled
                    />

                    <button
                        type="submit"
                        disabled={saving}
                        style={{
                            marginTop: "20px",
                            padding: "12px 20px",
                            cursor: "pointer",
                        }}
                    >
                        {saving ? "Saving..." : "Save Changes"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default ProfilePage;