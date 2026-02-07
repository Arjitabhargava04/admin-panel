import { useEffect, useState } from "react";
import DefaultSkeleton from "../components/common/DefaultSkeleton";
import PendingActionMenu from "../components/common/PendingActionMenu";

interface Address {
  addressType?: string;
  country?: string;
  state?: string;
  city?: string;
  zip?: string;
  zipCode?: string;
  street?: string;
  houseNo?: string;
}

interface PendingRegistration {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    specialization: string | null;
    practitionerType: string | null;
    addresses: Address[];
    status: string;
    createdAt: string;
}

export default function PendingRegistrations() {
    const [registrations, setRegistrations] = useState<PendingRegistration[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    const fetchRegistrations = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/pending-registrations`);
            const data = await res.json();
            if (data.success && Array.isArray(data.data)) {
                setRegistrations(data.data);
            } else {
                setRegistrations([]);
            }
        } catch (error) {
            console.error("Failed to fetch pending registrations", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRegistrations();
    }, []);

    const handleApprove = async (id: string) => {
        if (!confirm("Are you sure you want to approve this registration? It will be added as a Practice.")) return;

        // Optimistic update
        setRegistrations((prev) => prev.filter((r) => r.id !== id));

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/pending-registrations/${id}/approve`, {
                method: "POST",
            });
            const data = await res.json();

            if (!res.ok) {
                alert(data.message || "Failed to approve");
                fetchRegistrations(); // Rollback/Re-fetch
            }
        } catch (err) {
            console.error(err);
            alert("Error approving");
            fetchRegistrations(); // Rollback/Re-fetch
        }
    };


    const handleReject = async (id: string) => {
        if (!confirm("Are you sure you want to reject this registration? It will be permanently removed.")) return;

        // Optimistic update
        setRegistrations((prev) => prev.filter((r) => r.id !== id));

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/pending-registrations/${id}/reject`, {
                method: "DELETE",
            });
            if (!res.ok) {
                alert("Failed to reject");
                fetchRegistrations();
            }
        } catch (err) {
            console.error(err);
            alert("Error rejecting");
            fetchRegistrations();
        }
    };

    return (
        <>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-[28px] font-semibold">Pending Registrations</h1>
            </div>

            <div
                style={{
                    background: "#fff",
                    borderRadius: "12px",
                    overflow: "hidden",
                    border: "1px solid #b4b4b4",
                    minHeight: "400px",
                    boxShadow: "none",
                }}
            >
                <table
                    className="w-full text-sm"
                    style={{
                        width: "100%",
                        borderCollapse: "separate",
                        borderSpacing: 0,
                        fontSize: "14px",
                    }}
                >
                    <thead>
                        <tr
                            style={{
                                background: "var(--table-header)",
                                borderBottom: "1px solid #e5e7eb",
                            }}
                        >
                            {[
                                "First name",
                                "Last name",
                                "Email",
                                "Phone",
                                "Type",
                                "Submitted",
                                "Action",
                            ].map((h) => (
                                <th
                                    key={h}
                                    style={{
                                        padding: "14px 16px",
                                        textAlign: "left",
                                        fontWeight: 700,
                                        color: "#374151",
                                        fontSize: "13px",
                                        borderBottom: "1px solid #e5e7eb",
                                    }}
                                >
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {loading && (
                            <tr>
                                <td colSpan={7}>
                                    <div className="p-4 space-y-4">
                                        {Array.from({ length: 5 }).map((_, index) => (
                                            <DefaultSkeleton key={index} />
                                        ))}
                                    </div>
                                </td>
                            </tr>
                        )}

                        {!loading && registrations.length === 0 && (
                            <tr>
                                <td colSpan={7} style={emptyCell}>
                                    No pending registrations found
                                </td>
                            </tr>
                        )}

                        {registrations.map((r) => (
                            <tr
                                key={r.id}
                                style={{
                                    borderBottom: "1px solid #b4b4b4",
                                }}
                            >
                                <td style={cell}>{r.firstName}</td>
                                <td style={cell}>{r.lastName}</td>
                                <td style={cell}>{r.email}</td>
                                <td style={cell}>{r.phoneNumber}</td>
                                <td style={cell}>{r.practitionerType || "-"}</td>
                                <td style={cell}>{new Date(r.createdAt).toLocaleDateString()}</td>
                                <td style={cell}>
                                    <PendingActionMenu
                                        onApprove={() => handleApprove(r.id)}
                                        onReject={() => handleReject(r.id)}
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
}

/* ---------- STYLES ---------- */
const cell: React.CSSProperties = {
    padding: "14px 16px",
    color: "#374151",
    verticalAlign: "middle",
    borderTop: "1px solid #e7e7e7",
};

const emptyCell: React.CSSProperties = {
    padding: "24px",
    textAlign: "center",
    color: "#6b7280",
};
