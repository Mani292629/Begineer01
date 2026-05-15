// ─── UserCard Component ────────────────────────────────────────────────────────
// Concept #2: Functional Components with Props
// Concept #7: Component Communication (passing function up to parent)

import type { User } from "../../types/user";
import Button from "../ui/Button";

interface UserCardProps {
  user: User;
  onRemove: (id: number) => void;
  onEdit: () => void;
}

const UserCard = ({
  user,
  onRemove,
  onEdit,
}: UserCardProps) => {

  const initials = user.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="user-card card--premium">
      <div className="flex items-center gap-md">
        <div className="user-card__avatar">
          {initials}
        </div>
        <div>
          <h4 className="user-card__name">{user.name}</h4>
          <p className="user-card__email">{user.email}</p>
        </div>
      </div>
      <div className="flex items-center gap-md">
        <span className={`concept-badge role--${user.role}`}>
          {user.role}
        </span>
        
        {/* Concept #7: Communication — calling parent functions */}
        <Button
          label="Edit"
          variant="ghost"
          size="sm"
          onClick={onEdit}
        />
        <Button
          label="Remove"
          variant="danger"
          size="sm"
          onClick={() => onRemove(user.id)}
        />
      </div>
    </div>
  );
};

export default UserCard;