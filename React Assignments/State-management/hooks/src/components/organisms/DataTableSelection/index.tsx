
import React, { useState } from "react";
import { Box, Paper, Table, TableContainer, TableBody } from "@mui/material";
import Heading from "../../molecules/Heading";
import Refresher from "../../molecules/Refresher";
import {
  myContractsTable,
  myCashKicksTable,
  Data,
} from "../../../utils/constants";
import { styled } from "@mui/material/styles";
import theme from "../../../theme/theme";
import ButtonTab from "../../atoms/Button";
import TableRowItem from "../../molecules/TableRowItem";
import TableHeaderItem from "../../molecules/TableHeader";

const StyledtableContainer = styled("div")({
  maxWidth: "996px",
  maxHeight: "354px",
  marginTop: "0px",
});

const Headers = styled("div")({
  color: theme.palette.text.primary,
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  maxWidth: "996px",
  height: "29px",
  marginBottom: "0px",
  paddingTop: "20px",
});

const PageContainer = styled(Box)({
  backgroundColor: "#28272B",
});

const StyledButtonTab = styled(ButtonTab)({
  width: "147px",
  height: "43px",
  borderRadius: "12px",
  gap: "8px",
  color: "white",
  border: "0px",
});

const ButtonGroupContainer = styled(Box)({
  display: "flex",
  width: "312px",
  height: "43px",
  gap: "12px",
  marginTop: "30px",
  marginBottom: "0px",
});

const DataTableSelection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(Data.contractsButton);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);

  const handleCheckboxToggle = (index: number) => {
    if (selectedIndices.includes(index)) {
      setSelectedIndices((prev) => prev.filter((i) => i !== index));
    } else {
      setSelectedIndices((prev) => [...prev, index]);
    }
  };


  const isRowSelected = (index: number) => selectedIndices.includes(index);

  const renderTable = () => {
    const isContractsTab = activeTab === Data.contractsButton;
    const dataToRender = isContractsTab
      ? myContractsTable
      : selectedIndices.map((i) => myCashKicksTable[i]);

    const headers = isContractsTab
      ? Object.values(Data.ContractsMetaData)
      : Object.values(Data.KicksMetaData);

    return (
      <>
        <TableHeaderItem headers={headers}/>
        <TableBody>
          {dataToRender.map((row, index) => {
            const realIndex = isContractsTab ? index : selectedIndices[index];
            return (
              <TableRowItem
                key={realIndex}
                row={row}
                isChecked={isRowSelected(realIndex)}
                onCheckToggle={() => handleCheckboxToggle(realIndex)}
                showCheckbox={isContractsTab}
              />
            );
          })}
        </TableBody>
      </>
    );
  };

  return (
    <PageContainer>
      <Headers>
        <Heading />
        <Refresher />
      </Headers>
      <ButtonGroupContainer>
        <StyledButtonTab
          variant={activeTab === Data.contractsButton ? "contained" : "outlined"}
          label={Data.contractsButton}
          onClick={() => setActiveTab(Data.contractsButton)}
        />
        <StyledButtonTab
          variant={activeTab === Data.kicksButton ? "contained" : "outlined"}
          label={Data.kicksButton}
          onClick={() => setActiveTab(Data.kicksButton)}
        />
      </ButtonGroupContainer>
      <StyledtableContainer>
        <TableContainer component={Paper}>
          <Table>{renderTable()}</Table>
        </TableContainer>
      </StyledtableContainer>
    </PageContainer>
  );
};

export default DataTableSelection;
