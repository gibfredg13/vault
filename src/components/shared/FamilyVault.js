import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './FamilyVault.css';

const FamilyVault = ({ isOpen, onClose }) => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState('shared');
  const [showInviteModal, setShowInviteModal] = useState(false);

  // Family members
  const familyMembers = [
    {
      id: 1,
      name: 'Emma Pietersen',
      role: t('family.partner'),
      avatar: '👩',
      status: 'active',
      lastAccess: '2026-01-23',
      permissions: ['view', 'edit', 'share'],
    },
    {
      id: 2,
      name: 'Lucas Pietersen',
      role: t('family.child'),
      avatar: '👦',
      status: 'active',
      lastAccess: '2026-01-15',
      permissions: ['view'],
      isDependent: true,
    },
    {
      id: 3,
      name: 'Sophie Pietersen',
      role: t('family.child'),
      avatar: '👧',
      status: 'active',
      lastAccess: '2026-01-10',
      permissions: ['view'],
      isDependent: true,
    },
    {
      id: 4,
      name: 'Maria Pietersen',
      role: t('family.mother'),
      avatar: '👵',
      status: 'pending',
      lastAccess: null,
      permissions: ['view'],
      isElderly: true,
    },
  ];

  // Shared documents
  const sharedDocs = [
    {
      id: 1,
      title: t('family.jointWill'),
      category: 'legal',
      sharedWith: ['Emma Pietersen'],
      lastUpdated: '2026-01-15',
    },
    {
      id: 2,
      title: t('family.houseDeed'),
      category: 'financial',
      sharedWith: ['Emma Pietersen'],
      lastUpdated: '2025-06-20',
    },
    {
      id: 3,
      title: t('family.familyPhotos'),
      category: 'legacy',
      sharedWith: ['Emma Pietersen', 'Lucas Pietersen', 'Sophie Pietersen'],
      lastUpdated: '2026-01-20',
    },
  ];

  // Family tree data
  const familyTree = {
    self: { name: 'Jan Pietersen', avatar: '👨' },
    partner: { name: 'Emma Pietersen', avatar: '👩' },
    children: [
      { name: 'Lucas Pietersen', avatar: '👦' },
      { name: 'Sophie Pietersen', avatar: '👧' },
    ],
    parents: [
      { name: 'Hendrik Pietersen', avatar: '👴', deceased: true },
      { name: 'Maria Pietersen', avatar: '👵' },
    ],
  };

  // Collaborative tasks
  const tasks = [
    {
      id: 1,
      title: t('family.reviewWill'),
      assignee: 'Emma Pietersen',
      dueDate: '2026-02-15',
      status: 'in-progress',
    },
    {
      id: 2,
      title: t('family.uploadInsurance'),
      assignee: 'Jan Pietersen',
      dueDate: '2026-01-30',
      status: 'pending',
    },
    {
      id: 3,
      title: t('family.addChildrenBeneficiaries'),
      assignee: 'Emma Pietersen',
      dueDate: '2026-02-01',
      status: 'completed',
    },
  ];

  if (!isOpen) return null;

  return (
    <div className="family-vault-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="family-vault-modal">
        <div className="family-header">
          <div className="family-header-content">
            <div className="family-icon">👨‍👩‍👧‍👦</div>
            <div>
              <h2>{t('family.title')}</h2>
              <p>{t('family.subtitle')}</p>
            </div>
          </div>
          <button className="close-family-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="family-tabs">
          <button 
            className={`fam-tab ${activeTab === 'shared' ? 'active' : ''}`}
            onClick={() => setActiveTab('shared')}
          >
            📄 {t('family.shared')}
          </button>
          <button 
            className={`fam-tab ${activeTab === 'members' ? 'active' : ''}`}
            onClick={() => setActiveTab('members')}
          >
            👥 {t('family.members')}
          </button>
          <button 
            className={`fam-tab ${activeTab === 'tree' ? 'active' : ''}`}
            onClick={() => setActiveTab('tree')}
          >
            🌳 {t('family.familyTree')}
          </button>
          <button 
            className={`fam-tab ${activeTab === 'tasks' ? 'active' : ''}`}
            onClick={() => setActiveTab('tasks')}
          >
            ✅ {t('family.tasks')}
          </button>
        </div>

        <div className="family-content">
          {activeTab === 'shared' && (
            <div className="shared-section">
              <div className="section-header">
                <h3>{t('family.sharedDocuments')}</h3>
                <button className="share-new-btn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                  {t('family.shareNew')}
                </button>
              </div>

              <div className="shared-docs-list">
                {sharedDocs.map(doc => (
                  <div key={doc.id} className="shared-doc-card">
                    <div className="doc-icon">
                      {doc.category === 'legal' ? '📋' : 
                       doc.category === 'financial' ? '💰' : '📷'}
                    </div>
                    <div className="doc-info">
                      <h4>{doc.title}</h4>
                      <div className="doc-meta">
                        <span className="shared-with">
                          {t('family.sharedWith')}: {doc.sharedWith.join(', ')}
                        </span>
                        <span className="last-updated">
                          {new Date(doc.lastUpdated).toLocaleDateString(language === 'nl' ? 'nl-NL' : 'en-GB')}
                        </span>
                      </div>
                    </div>
                    <button className="doc-action-btn">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="1"/>
                        <circle cx="19" cy="12" r="1"/>
                        <circle cx="5" cy="12" r="1"/>
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'members' && (
            <div className="members-section">
              <div className="section-header">
                <h3>{t('family.familyMembers')}</h3>
                <button className="invite-btn" onClick={() => setShowInviteModal(true)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                    <circle cx="8.5" cy="7" r="4"/>
                    <line x1="20" y1="8" x2="20" y2="14"/>
                    <line x1="23" y1="11" x2="17" y2="11"/>
                  </svg>
                  {t('family.invite')}
                </button>
              </div>

              <div className="members-list">
                {familyMembers.map(member => (
                  <div key={member.id} className={`member-card ${member.status}`}>
                    <div className="member-avatar">{member.avatar}</div>
                    <div className="member-info">
                      <div className="member-name-row">
                        <h4>{member.name}</h4>
                        {member.isDependent && (
                          <span className="member-badge dependent">
                            {t('family.dependent')}
                          </span>
                        )}
                        {member.isElderly && (
                          <span className="member-badge elderly">
                            {t('family.elderly')}
                          </span>
                        )}
                      </div>
                      <span className="member-role">{member.role}</span>
                      <div className="member-permissions">
                        {member.permissions.map(perm => (
                          <span key={perm} className="perm-tag">{perm}</span>
                        ))}
                      </div>
                    </div>
                    <div className="member-status">
                      {member.status === 'active' ? (
                        <span className="status-active">
                          <span className="status-dot"></span>
                          {t('family.active')}
                        </span>
                      ) : (
                        <span className="status-pending">
                          {t('family.invitationSent')}
                        </span>
                      )}
                      {member.lastAccess && (
                        <span className="last-access">
                          {t('family.lastSeen')}: {new Date(member.lastAccess).toLocaleDateString(language === 'nl' ? 'nl-NL' : 'en-GB')}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'tree' && (
            <div className="tree-section">
              <h3>{t('family.treeVisualization')}</h3>
              
              <div className="family-tree">
                {/* Parents row */}
                <div className="tree-row parents-row">
                  {familyTree.parents.map((parent, idx) => (
                    <div key={idx} className={`tree-node ${parent.deceased ? 'deceased' : ''}`}>
                      <div className="node-avatar">{parent.avatar}</div>
                      <span className="node-name">{parent.name}</span>
                      {parent.deceased && <span className="deceased-marker">†</span>}
                    </div>
                  ))}
                </div>

                <div className="tree-connector vertical"></div>

                {/* Self and partner row */}
                <div className="tree-row couple-row">
                  <div className="tree-node self">
                    <div className="node-avatar">{familyTree.self.avatar}</div>
                    <span className="node-name">{familyTree.self.name}</span>
                    <span className="node-label">{t('family.you')}</span>
                  </div>
                  <div className="couple-connector">
                    <span>💍</span>
                  </div>
                  <div className="tree-node partner">
                    <div className="node-avatar">{familyTree.partner.avatar}</div>
                    <span className="node-name">{familyTree.partner.name}</span>
                  </div>
                </div>

                <div className="tree-connector vertical"></div>

                {/* Children row */}
                <div className="tree-row children-row">
                  {familyTree.children.map((child, idx) => (
                    <div key={idx} className="tree-node child">
                      <div className="node-avatar">{child.avatar}</div>
                      <span className="node-name">{child.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="tree-legend">
                <div className="legend-item">
                  <span className="legend-color self"></span>
                  <span>{t('family.youOwner')}</span>
                </div>
                <div className="legend-item">
                  <span className="legend-color active"></span>
                  <span>{t('family.vaultAccess')}</span>
                </div>
                <div className="legend-item">
                  <span className="legend-color deceased"></span>
                  <span>{t('family.deceased')}</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tasks' && (
            <div className="tasks-section">
              <div className="section-header">
                <h3>{t('family.collaborativeTasks')}</h3>
                <button className="add-task-btn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                  {t('family.newTask')}
                </button>
              </div>

              <div className="tasks-list">
                {tasks.map(task => (
                  <div key={task.id} className={`task-card status-${task.status}`}>
                    <div className="task-checkbox">
                      {task.status === 'completed' ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="#22C55E" stroke="white" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"/>
                          <polyline points="9,12 11,14 15,10"/>
                        </svg>
                      ) : (
                        <div className="empty-checkbox"></div>
                      )}
                    </div>
                    <div className="task-info">
                      <h4>{task.title}</h4>
                      <div className="task-meta">
                        <span className="task-assignee">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                            <circle cx="12" cy="7" r="4"/>
                          </svg>
                          {task.assignee}
                        </span>
                        <span className="task-due">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                            <line x1="16" y1="2" x2="16" y2="6"/>
                            <line x1="8" y1="2" x2="8" y2="6"/>
                            <line x1="3" y1="10" x2="21" y2="10"/>
                          </svg>
                          {new Date(task.dueDate).toLocaleDateString(language === 'nl' ? 'nl-NL' : 'en-GB')}
                        </span>
                      </div>
                    </div>
                    <span className={`task-status-badge ${task.status}`}>
                      {task.status === 'completed' ? t('family.completed') :
                       task.status === 'in-progress' ? t('family.inProgress') :
                       t('family.pending')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Invite Modal */}
        {showInviteModal && (
          <div className="invite-modal-overlay" onClick={() => setShowInviteModal(false)}>
            <div className="invite-modal" onClick={e => e.stopPropagation()}>
              <h3>{t('family.inviteFamilyMember')}</h3>
              <div className="invite-form">
                <div className="form-group">
                  <label>{t('family.emailAddress')}</label>
                  <input type="email" placeholder="email@example.com" />
                </div>
                <div className="form-group">
                  <label>{t('family.relationship')}</label>
                  <select>
                    <option value="spouse">{t('family.partner')}</option>
                    <option value="child">{t('family.child')}</option>
                    <option value="parent">{t('family.parent')}</option>
                    <option value="sibling">{t('family.sibling')}</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>{t('family.permissions')}</label>
                  <div className="permission-checkboxes">
                    <label><input type="checkbox" defaultChecked /> {t('family.view')}</label>
                    <label><input type="checkbox" /> {t('common.edit')}</label>
                    <label><input type="checkbox" /> {t('family.share')}</label>
                  </div>
                </div>
                <div className="invite-actions">
                  <button className="cancel-btn" onClick={() => setShowInviteModal(false)}>
                    {t('common.cancel')}
                  </button>
                  <button className="send-invite-btn">
                    {t('family.sendInvitation')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FamilyVault;
