import React from 'react';
import NoteItem from './NoteItem';

function formatGroupHeader(groupKey) {
  const [year, month] = groupKey.split('-');
  const date = new Date(year, parseInt(month) - 1, 1);
  return date.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
}

function groupNotesByMonth(notes) {
  return notes.reduce((groups, note) => {
    const d = new Date(note.createdAt);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    if (!groups[key]) groups[key] = [];
    groups[key].push(note);
    return groups;
  }, {});
}

function NotesList({ notes, onDelete, onArchive, dataTestId = 'notes-list', searchKeyword = '' }) {
  const hasNotes = Array.isArray(notes) && notes.length > 0;

  if (!hasNotes) {
    return (
      <div className="notes-list" data-testid={dataTestId}>
        <p
          className="notes-list__empty-message"
          data-testid={`${dataTestId}-empty`}
        >
          Tidak ada catatan
        </p>
      </div>
    );
  }

  const groupedNotes = groupNotesByMonth(notes);
  const sortedGroupKeys = Object.keys(groupedNotes).sort((a, b) => b.localeCompare(a));

  return (
    <div className="notes-list" data-testid={dataTestId}>
      {sortedGroupKeys.map((groupKey) => (
        <section
          key={groupKey}
          className="notes-group"
          data-testid={`${groupKey}-group`}
        >
          <h3>
            {formatGroupHeader(groupKey)}{' '}
            <span data-testid={`${groupKey}-group-count`}>
              {groupedNotes[groupKey].length} catatan
            </span>
          </h3>
          {groupedNotes[groupKey].map((note) => (
            <NoteItem
              key={note.id}
              note={note}
              onDelete={onDelete}
              onArchive={onArchive}
              searchKeyword={searchKeyword}
            />
          ))}
        </section>
      ))}
    </div>
  );
}

export default NotesList;
