import { useState, ChangeEvent, FormEvent } from "react";
import UserCard from "../components/common/UserCard";
import ConceptBadge from "../components/common/ConceptBadge";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { User, UserRole } from "../types/user";

const Dashboard = () => {
    // Concept #3: useState with TypeScript
    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [role, setRole] = useState<UserRole>("viewer");
    const [users, setUsers] = useState<User[]>([]);
    const [editingId, setEditingId] = useState<number | null>(null);

    // Concept #3: Simple Validation State
    const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

    // Concept #4: Event Handling with Types
    const handleNameChange = (event: ChangeEvent<HTMLInputElement>) => {
        setName(event.target.value);
        if (event.target.value.trim()) {
            setErrors((prev) => ({ ...prev, name: undefined }));
        }
    };

    const handleEmailChange = (event: ChangeEvent<HTMLInputElement>) => {
        setEmail(event.target.value);
        if (event.target.value.includes("@")) {
            setErrors((prev) => ({ ...prev, email: undefined }));
        }
    };

    // Concept #2 & #3: CRUD UI (Update) & Validation
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        // Concept #3: Simple Validation logic
        const newErrors: { name?: string; email?: string } = {};
        if (!name.trim()) newErrors.name = "Name is required";
        if (!email.trim()) newErrors.email = "Email is required";
        else if (!email.includes("@")) newErrors.email = "Invalid email format";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        if (editingId !== null) {
            // Concept #2: CRUD (Update)
            setUsers(users.map(u => u.id === editingId ? { ...u, name, email, role } : u));
            setEditingId(null);
        } else {
            // Concept #2: CRUD (Create)
            const newUser: User = {
                id: Date.now(),
                name,
                email,
                role,
            };
            setUsers([...users, newUser]);
        }

        setName("");
        setEmail("");
        setRole("viewer");
        setErrors({});
    };

    const startEdit = (user: User) => {
        setEditingId(user.id);
        setName(user.name);
        setEmail(user.email);
        setRole(user.role);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const cancelEdit = () => {
        setEditingId(null);
        setName("");
        setEmail("");
        setRole("viewer");
        setErrors({});
    };

    const removeUser = (id: number) => {
        if (editingId === id) cancelEdit();
        setUsers(users.filter((user) => user.id !== id));
    };

    return (
        <div className="container">
            <header className="page-header">
                <div className="flex justify-center mb-md">
                    <div className="concept-badge-group">
                        <ConceptBadge concept="form" label="CRUD UI" />
                        <ConceptBadge concept="state" label="Validation" />
                        <ConceptBadge concept="events" label="Communication" />
                    </div>
                </div>
                <h1 className="page-title">{editingId ? "Edit User" : "User Management"}</h1>
                <p className="page-subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    {editingId ? `Updating record #${editingId}` : "Full CRUD implementation with real-time validation and complex state."}
                </p>
            </header>

            <section className="section">
                <div className={`card ${editingId ? 'card--glow-primary' : ''}`}>
                    <form onSubmit={handleSubmit} className="form">
                        <div className="form-row">
                            <Input
                                label="Full Name"
                                placeholder="e.g. John Doe"
                                value={name}
                                onChange={handleNameChange}
                                error={errors.name}
                                required
                            />
                            <Input
                                label="Email Address"
                                type="email"
                                placeholder="john@example.com"
                                value={email}
                                onChange={handleEmailChange}
                                error={errors.email}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label className="input-label">Role</label>
                            <select
                                className="input-field"
                                value={role}
                                onChange={(e) => setRole(e.target.value as UserRole)}
                            >
                                <option value="viewer">Viewer</option>
                                <option value="editor">Editor</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>

                        <div className="form-actions">
                            <Button
                                label={editingId ? "Update User" : "Add User"}
                                type="submit"
                                variant="primary"
                            />
                            {editingId && (
                                <Button label="Cancel" onClick={cancelEdit} variant="ghost" />
                            )}
                        </div>
                    </form>
                </div>
            </section>

            <section className="section">
                <div className="section__header">
                    <div>
                        <h2 className="section__title">
                            Active Users <span className="count-badge">{users.length}</span>
                        </h2>
                        <p className="section__desc">Concept #2: CRUD (Read, Update, Delete)</p>
                    </div>
                    <ConceptBadge concept="list" label="Lists" />
                </div>

                <div className="flex-col gap-md">
                    {users.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-state__icon">👥</div>
                            <h3 className="empty-state__title">No users yet</h3>
                            <p className="empty-state__desc">Add a user above to get started.</p>
                        </div>
                    ) : (
                        users.map((user) => (
                            <UserCard
                                key={user.id}
                                user={user}
                                onRemove={removeUser}
                                onEdit={() => startEdit(user)} // Concept #7: Component Communication
                            />
                        ))
                    )}
                </div>
            </section>
        </div>
    );
};

export default Dashboard;