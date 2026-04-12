import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaPlus, FaTimes, FaUsers, FaMapMarkerAlt, FaUserTie } from "react-icons/fa";

const isAdmin = true;

const validDestinations = [
  "Everest Base Camp", "Annapurna Circuit", "Langtang Valley",
  "Manaslu Circuit", "Ghorepani Poon Hill", "Makalu Base Camp",
  "Kanchenjunga Trek", "Upper Mustang", "Rolwaling Trek", "Upper Dolpo"
];

function GroupTrips() {
  const [groups, setGroups] = useState([]);
  const [newMember, setNewMember] = useState("");
  const [selectedGroupId, setSelectedGroupId] = useState(null);
  const [newMemberImage, setNewMemberImage] = useState("");
  const [newGroup, setNewGroup] = useState({ destination: "", leader: "", leaderImage: "" });

  const handleAddMember = () => {
    if (!newMember || !selectedGroupId) return;
    setGroups(groups.map(group => {
      if (group.id === selectedGroupId && group.members.length < 10) {
        return { ...group, members: [...group.members, { name: newMember, image: newMemberImage || "https://i.pravatar.cc/50?u=" + newMember }] };
      }
      return group;
    }));
    setNewMember(""); setNewMemberImage(""); setSelectedGroupId(null);
  };

  const handleDeleteMember = (groupId, memberName) => {
    setGroups(groups.map(group =>
      group.id === groupId ? { ...group, members: group.members.filter(m => m.name !== memberName) } : group
    ));
  };

  const handleCreateGroup = () => {
    const { destination, leader, leaderImage } = newGroup;
    if (!destination || !leader) return;
    const isValid = validDestinations.some(d => d.toLowerCase() === destination.trim().toLowerCase());
    if (!isValid) { alert(`"${destination}" is not valid.\n\nValid destinations:\n${validDestinations.join("\n")}`); return; }
    if (!window.confirm(`Create group for "${destination}" with leader "${leader}"?`)) return;
    setGroups([...groups, {
      id: `grp${Date.now()}`, destination: destination.trim(), leader: leader.trim(),
      members: [{ name: leader.trim(), image: leaderImage || "https://i.pravatar.cc/50?u=" + leader }]
    }]);
    setNewGroup({ destination: "", leader: "", leaderImage: "" });
  };

  const handleDeleteGroup = (groupId, destination) => {
    if (!window.confirm(`Delete group "${destination}"?`)) return;
    setGroups(groups.filter(g => g.id !== groupId));
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

        .gt-page {
          background: #080b15;
          min-height: 100vh;
          font-family: 'Outfit', sans-serif;
          padding: 5rem 0;
        }

        .gt-inner {
          max-width: 1000px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .gt-header { margin-bottom: 3rem; }

        .gt-label {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #63b3ed;
          display: block;
          margin-bottom: 0.5rem;
        }

        .gt-title {
          font-size: 2rem;
          font-weight: 700;
          color: #e2e8f0;
          margin: 0 0 0.5rem;
        }

        .gt-subtitle {
          font-size: 0.88rem;
          color: rgba(180,200,230,0.45);
          font-weight: 300;
        }

        /* Create form */
        .create-card {
          background: rgba(99,179,237,0.05);
          border: 1px solid rgba(99,179,237,0.15);
          border-radius: 16px;
          padding: 2rem;
          margin-bottom: 3rem;
        }

        .create-card h3 {
          font-size: 1rem;
          font-weight: 600;
          color: #e2e8f0;
          margin: 0 0 1.2rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .create-card h3 svg { color: #63b3ed; }

        .create-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr auto;
          gap: 0.75rem;
          align-items: end;
        }

        .gt-field label {
          display: block;
          font-size: 0.72rem;
          font-weight: 500;
          color: rgba(180,200,230,0.55);
          letter-spacing: 0.05em;
          margin-bottom: 0.35rem;
        }

        .gt-input {
          width: 100%;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 9px;
          padding: 0.65rem 0.9rem;
          font-family: 'Outfit', sans-serif;
          font-size: 0.85rem;
          color: #e2e8f0;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
          box-sizing: border-box;
        }

        .gt-input::placeholder { color: rgba(180,200,230,0.25); }

        .gt-input:focus {
          border-color: rgba(99,179,237,0.45);
          background: rgba(99,179,237,0.05);
        }

        .gt-btn-create {
          background: #63b3ed;
          color: #0a0e1a;
          border: none;
          border-radius: 9px;
          padding: 0.65rem 1.2rem;
          font-family: 'Outfit', sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s, transform 0.2s;
          white-space: nowrap;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .gt-btn-create:hover { background: #90cdf4; transform: translateY(-1px); }

        /* Group cards */
        .group-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          margin-bottom: 3rem;
        }

        .group-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px;
          padding: 1.5rem;
          transition: border-color 0.3s;
        }

        .group-card:hover { border-color: rgba(99,179,237,0.25); }

        .group-card-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 1rem;
        }

        .group-destination {
          font-size: 1rem;
          font-weight: 600;
          color: #e2e8f0;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .group-destination svg { color: #63b3ed; font-size: 0.85rem; }

        .group-count {
          font-size: 0.72rem;
          font-weight: 600;
          background: rgba(99,179,237,0.1);
          color: #63b3ed;
          padding: 0.2rem 0.6rem;
          border-radius: 50px;
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .group-leader {
          font-size: 0.8rem;
          color: rgba(180,200,230,0.5);
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .group-leader svg { color: #a78bfa; }
        .group-leader span { color: #e2e8f0; font-weight: 500; }

        .member-list {
          list-style: none;
          padding: 0;
          margin: 0 0 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .member-item {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          background: rgba(255,255,255,0.03);
          border-radius: 8px;
          padding: 0.45rem 0.7rem;
        }

        .member-item img {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          object-fit: cover;
          border: 1px solid rgba(99,179,237,0.2);
          flex-shrink: 0;
        }

        .member-name {
          font-size: 0.83rem;
          color: rgba(180,200,230,0.75);
          flex: 1;
        }

        .leader-badge {
          font-size: 0.62rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #a78bfa;
          background: rgba(167,139,250,0.1);
          padding: 0.15rem 0.45rem;
          border-radius: 4px;
        }

        .del-member-btn {
          background: none;
          border: none;
          color: rgba(180,200,230,0.3);
          cursor: pointer;
          font-size: 0.75rem;
          padding: 2px;
          transition: color 0.2s;
          line-height: 1;
        }

        .del-member-btn:hover { color: #fc8181; }

        /* Add member form */
        .add-member-row {
          display: flex;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }

        .add-member-row .gt-input { flex: 1; }

        .gt-btn-add {
          background: rgba(99,179,237,0.12);
          color: #63b3ed;
          border: 1px solid rgba(99,179,237,0.2);
          border-radius: 9px;
          padding: 0.6rem 0.9rem;
          font-family: 'Outfit', sans-serif;
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
        }

        .gt-btn-add:hover { background: rgba(99,179,237,0.2); }

        .gt-btn-delete {
          background: rgba(252,129,129,0.08);
          color: #fc8181;
          border: 1px solid rgba(252,129,129,0.15);
          border-radius: 9px;
          padding: 0.6rem 0.9rem;
          font-family: 'Outfit', sans-serif;
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
          margin-top: 0.75rem;
          width: 100%;
        }

        .gt-btn-delete:hover { background: rgba(252,129,129,0.15); }

        .empty-state {
          text-align: center;
          padding: 3rem;
          color: rgba(180,200,230,0.3);
          font-size: 0.9rem;
          border: 1px dashed rgba(255,255,255,0.07);
          border-radius: 16px;
          margin-bottom: 3rem;
        }

        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.82rem;
          font-weight: 500;
          color: rgba(180,200,230,0.4);
          text-decoration: none;
          transition: color 0.2s;
        }

        .back-link:hover { color: #63b3ed; }

        @media (max-width: 700px) {
          .create-grid { grid-template-columns: 1fr; }
          .group-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="gt-page">
        <div className="gt-inner">

          <div className="gt-header">
            <span className="gt-label">Adventures Together</span>
            <h2 className="gt-title">Group Trip Organizer</h2>
            <p className="gt-subtitle">Create and manage trekking groups across Nepal's finest trails.</p>
          </div>

          {isAdmin && (
            <div className="create-card">
              <h3><FaPlus /> Create New Group</h3>
              <div className="create-grid">
                <div className="gt-field">
                  <label>Destination</label>
                  <input className="gt-input" type="text" placeholder="e.g. Everest Base Camp"
                    value={newGroup.destination}
                    onChange={e => setNewGroup({ ...newGroup, destination: e.target.value })} />
                </div>
                <div className="gt-field">
                  <label>Group Leader</label>
                  <input className="gt-input" type="text" placeholder="Leader name"
                    value={newGroup.leader}
                    onChange={e => setNewGroup({ ...newGroup, leader: e.target.value })} />
                </div>
                <div className="gt-field">
                  <label>Leader Image URL (optional)</label>
                  <input className="gt-input" type="text" placeholder="https://..."
                    value={newGroup.leaderImage}
                    onChange={e => setNewGroup({ ...newGroup, leaderImage: e.target.value })} />
                </div>
                <button className="gt-btn-create" onClick={handleCreateGroup}>
                  <FaPlus /> Create
                </button>
              </div>
            </div>
          )}

          {groups.length === 0 ? (
            <div className="empty-state">No groups yet. Create one above to get started.</div>
          ) : (
            <div className="group-grid">
              {groups.map(group => (
                <div key={group.id} className="group-card">
                  <div className="group-card-header">
                    <p className="group-destination">
                      <FaMapMarkerAlt /> {group.destination}
                    </p>
                    <span className="group-count">
                      <FaUsers /> {group.members.length}/10
                    </span>
                  </div>

                  <p className="group-leader">
                    <FaUserTie /> Leader: <span>{group.leader}</span>
                  </p>

                  <ol className="member-list">
                    {group.members.map((member, i) => (
                      <li key={i} className="member-item">
                        <img src={member.image} alt={member.name} />
                        <span className="member-name">{member.name}</span>
                        {member.name === group.leader && <span className="leader-badge">Leader</span>}
                        {isAdmin && member.name !== group.leader && (
                          <button className="del-member-btn" onClick={() => handleDeleteMember(group.id, member.name)}>
                            <FaTimes />
                          </button>
                        )}
                      </li>
                    ))}
                  </ol>

                  {isAdmin && group.members.length < 10 && (
                    <>
                      <div className="add-member-row">
                        <input className="gt-input" type="text" placeholder="Member name"
                          value={selectedGroupId === group.id ? newMember : ""}
                          onChange={e => { setNewMember(e.target.value); setSelectedGroupId(group.id); }} />
                        <input className="gt-input" type="text" placeholder="Image URL"
                          value={selectedGroupId === group.id ? newMemberImage : ""}
                          onChange={e => { setNewMemberImage(e.target.value); setSelectedGroupId(group.id); }} />
                        <button className="gt-btn-add" onClick={handleAddMember}>Add</button>
                      </div>
                    </>
                  )}

                  {isAdmin && (
                    <button className="gt-btn-delete" onClick={() => handleDeleteGroup(group.id, group.destination)}>
                      Delete Group
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          <Link to="/services" className="back-link">← Back to Services</Link>
        </div>
      </div>
    </>
  );
}

export default GroupTrips;