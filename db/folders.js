import db from "./client.js";

export async function getFolders() {
  const { rows } = await db.query(`SELECT * FROM folders`);
  return rows;
}

export async function getFolderById(id) {
  const { rows } = await db.query(
    `
    SELECT folders.*,
    COALESCE(
        json_agg(files.*) FILTER (WHERE files.id IS NOT NULL),
        '[]'
    ) AS files
    FROM folders
    LEFT JOIN files
    ON folders.id = files.folder_id
    WHERE folders.id = $1
    GROUP BY folders.id
  `,
    [id]
  );

  return rows[0];
}