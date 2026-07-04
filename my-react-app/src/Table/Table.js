import { CaretDownFilled } from "@ant-design/icons";
import { KeyboardArrowDown } from "@mui/icons-material";
import {
  Box,
  Checkbox,
  IconButton,
  Menu,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import { useState } from "react";

const TableDetails = ({ LEADS_DATA }) => {
  const [selected, setSelected] = useState([]);
  const [menuAnchor, setMenuAnchor] = useState(null);
  const COLUMNS = [
    { key: "name", label: "Name" },
    { key: "title", label: "Title" },
    { key: "company", label: "Company" },
    { key: "phone", label: "Phone" },
    { key: "email", label: "Email" },
    { key: "leadStatus", label: "Lead Status" },
    { key: "<CaretDownFilled />", label: "Owner" },
  ];
  const toggleRow = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };
  const allChecked = selected.length === LEADS_DATA.length;

  const toggleAll = () => {
    setSelected(allChecked ? [] : LEADS_DATA.map((l) => l.id));
  };
  return (
    <div>
      <Box sx={{ flex: 1, overflow: "auto", height: "calc(100vh - 200px)" }}>
        <Table>
          <TableHead>
            <TableRow
              sx={{
                backgroundColor: "#f9fafb",
                "& .MuiTableCell-root": {
                  py: 0,
                  height: 50,
                },
              }}
            >
              <TableCell></TableCell>
              <TableCell padding="checkbox">
                <Checkbox checked={allChecked} onChange={toggleAll} />
              </TableCell>

              {COLUMNS.map((col) => (
                <TableCell
                  key={col.key}
                  sx={{
                    borderRight: "1px solid #e5e7eb",
                    whiteSpace: "nowrap",
                    fontWeight: 600,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "100%",
                    }}
                  >
                    <span sx={{ color: "rgb(0 0 0 / 61%)", frontWeight: 600 }}>
                      {col.label}
                    </span>

                    <KeyboardArrowDown
                      fontSize="small"
                      sx={{
                        color: "rgba(0, 0, 0, 0.38)",
                        height: "1.4em",
                        width: "1.2em",
                      }}
                    />
                  </Box>
                </TableCell>
              ))}

              <TableCell />
            </TableRow>
          </TableHead>

          <TableBody>
            {LEADS_DATA.map((lead, index) => (
              <TableRow
                key={lead.id}
                hover
                sx={{
                  height: 50,
                  "& .MuiTableCell-root": {
                    py: 0,
                    height: 50,
                  },
                }}
              >
                <TableCell sx={{ color: "#6b7280", textAlign: "center" }}>
                  {index + 1}
                </TableCell>

                <TableCell padding="checkbox">
                  <Checkbox
                    checked={selected.includes(lead.id)}
                    onChange={() => toggleRow(lead.id)}
                  />
                </TableCell>

                <TableCell sx={{ color: "#ba7fea", cursor: "pointer" }}>
                  {lead.name}
                </TableCell>

                <TableCell>{lead.title}</TableCell>

                <TableCell sx={{ color: "#ba7fea" }}>{lead.company}</TableCell>

                <TableCell sx={{ color: "#ba7fea" }}>{lead.phone}</TableCell>

                <TableCell sx={{ color: "#ba7fea" }}>{lead.email}</TableCell>

                <TableCell>{lead.leadStatus}</TableCell>

                <TableCell sx={{ color: "#ba7fea", fontWeight: 600, }}>
                  {lead.ownerAlias}
                </TableCell>

                {/* Row menu */}
                <TableCell>
                  <IconButton onClick={(e) => setMenuAnchor(e.currentTarget)} sx={{ width: "20px", height: "20px", padding: "10px 10px", border: "1.4px solid #00000054", borderRadius: "5px" }}>
                <CaretDownFilled style={{fontSize:"14px"}} />
                    {/* <KeyboardArrowDown
                      sx={{
                        "& .MuiSvgIcon-root": { fill: "rgba(0, 0, 0, 0.38)" },
                        
                      }}
                    /> */}
                  </IconButton>

                  <Menu
                    anchorEl={menuAnchor}
                    open={Boolean(menuAnchor)}
                    onClose={() => setMenuAnchor(null)}
                  >
                    <MenuItem onClick={() => setMenuAnchor(null)}>
                      Edit
                    </MenuItem>
                    <MenuItem onClick={() => setMenuAnchor(null)}>
                      Delete
                    </MenuItem>
                    <MenuItem onClick={() => setMenuAnchor(null)}>
                      Convert
                    </MenuItem>
                  </Menu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </div>
  );
};
export default TableDetails;
