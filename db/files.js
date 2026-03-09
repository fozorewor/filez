import db from "#db/client";

export async function getFiles() {
  const { rows } = await db.query(`
    SELECT files.*, folders.name AS folder_name
    FROM files
    JOIN folders
    ON files.folder_id = folders.id
  `);

  return rows;
}

export async function createFile(name, size, folderId) {
  const { rows } = await db.query(
    `
    INSERT INTO files(name,size,folder_id)
    VALUES ($1,$2,$3)
    RETURNING *
  `,
    [name, size, folderId]
  );

  return rows[0];
}