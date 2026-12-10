function enhanceLists(root, page) {
  const titleClass = page === 'board' ? 'title_9' : 'title_1';
  for (const table of root.querySelectorAll('table.board-list')) {
    if (!table.querySelector(`:is(td, th).${titleClass}`)) continue;
    // Explicit roles preserve table semantics when narrow windows reflow the rows.
    setListRole(table, 'table');
    for (const group of [table.tHead, ...table.tBodies, table.tFoot]) {
      if (group) setListRole(group, 'rowgroup');
    }
    for (const row of table.rows) {
      setListRole(row, 'row');
      for (const cell of row.cells) {
        const headerRole = cell.scope === 'row' ? 'rowheader' : 'columnheader';
        setListRole(cell, cell.tagName === 'TH' ? headerRole : 'cell');
      }
    }
    table.classList.add('br-list-flow');
  }
}

function setListRole(element, role) {
  if (!element.hasAttribute('role')) element.setAttribute('role', role);
}
