import React, { useState, useRef, useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { ColumnGroup } from 'primereact/columngroup';
import { Row } from 'primereact/row';
import { useSelector } from 'react-redux';
import { betTransactionsSelector, winTransactionsSelector } from '../../../../store/selectors';
import { Button, ButtonGroup, HStack, IconButton, Spacer } from '@chakra-ui/react';
import { DownloadIcon, InfoIcon, InfoOutlineIcon, SearchIcon, ViewIcon } from '@chakra-ui/icons';
import { InputText } from 'primereact/inputtext';
import { FilterMatchMode, FilterOperator } from 'primereact/api';
import { formatRupee } from '../../../../utils/functions/formatRupee';
import PopoverWin from '../PopoverWin';
import PopoverBet from '../PopoverBet';
import PopoverGameResult from '../PopoverGameResult';

function WinRecordsTable() {
    const winRecords = useSelector(winTransactionsSelector)
    const totalWin  = winRecords.reduce((result, item) => result + item.amount , 0)
    const betRecords = useSelector(betTransactionsSelector)
    const totalBet  = betRecords.reduce((result, item) => result + item.amount , 0)

    const dt = useRef(null);

    const [filters, setFilters] = useState(null);
    const [globalFilterValue, setGlobalFilterValue] = useState('');

    // useEffect(() => {
    //     initFilters();
    // }, []);

    const cols = [
        { field: 'uid', header: 'Player Id' },
        { field: 'roundId', header: 'Round' },
        { field: 'tableId', header: 'Table' },
        { field: 'gameName', header: 'Game' },
        { field: 'amount', header: 'Amount' },
        { field: 'timestamp', header: 'DateTime' },
    ];

    // const initFilters = () => {
    //     setFilters({
    //         global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    //     });
    //     setGlobalFilterValue('');
    // };

    // const onGlobalFilterChange = (e) => {
    //     const value = e.target.value;
    //     let _filters = { ...filters };

    //     _filters['global'].value = value;

    //     setFilters(_filters);
    //     setGlobalFilterValue(value);
    // };

    const exportColumns = cols.map((col) => ({ title: col.header, dataKey: col.field }));


    const exportCSV = (selectionOnly) => {
        dt.current.exportCSV({ selectionOnly });
    };

    const exportPdf = () => {
        import('jspdf').then((jsPDF) => {
            import('jspdf-autotable').then(() => {
                const doc = new jsPDF.default(0, 0);

                doc.autoTable(exportColumns, winRecords);
                doc.save(`Player Win Records_${new Date().toLocaleString().replace(',','').replace(' ','_')}.pdf`);
            });
        });
    };

    const exportExcel = () => {
        import('xlsx').then((xlsx) => {
            const worksheet = xlsx.utils.json_to_sheet(winRecords);
            const workbook = { Sheets: { data: worksheet }, SheetNames: ['data'] };
            const excelBuffer = xlsx.write(workbook, {
                bookType: 'xlsx',
                type: 'array'
            });

            saveAsExcelFile(excelBuffer, `Player Win Records_${new Date().toLocaleString().replace(',','').replace(' ','_')}`);
        });
    };

    const saveAsExcelFile = (buffer, fileName) => {
        import('file-saver').then((module) => {
            if (module && module.default) {
                let EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
                let EXCEL_EXTENSION = '.xlsx';
                const data = new Blob([buffer], {
                    type: EXCEL_TYPE
                });

                module.default.saveAs(data, fileName + '_export_' + new Date().getTime() + EXCEL_EXTENSION);
            }
        });
    };


    const header = (
        <HStack direction={'row-reverse'}>
                {/* <span className="p-input-icon-left">
                    <InputText value={globalFilterValue} onChange={onGlobalFilterChange} placeholder="Keyword Search" />
                </span> */}
            <Spacer />
            <ButtonGroup variant={'outline'} spacing='6'>
                <Button leftIcon={<DownloadIcon />} size={'sm'} colorScheme='blue' onClick={() => exportCSV(false)} >CSV</Button>
                <Button leftIcon={<DownloadIcon />} size={'sm'} colorScheme='green' onClick={exportExcel}>XLS</Button>
                <Button leftIcon={<DownloadIcon />} size={'sm'} colorScheme='red' onClick={exportPdf}>PDF</Button>
            </ButtonGroup>
        </HStack>
    )

    const footerGroup = (
        <ColumnGroup>
            <Row>
                <Column footer="Totals:" colSpan={5} footerStyle={{ textAlign: 'right', fontWeight: 'bold' }} />
                <Column footer={formatRupee(totalBet)} />
                <Column footer={formatRupee(totalWin)} />
                <Column footer='' />
                <Column footer='' />
                <Column footer='' />
            </Row>
            <Row>
                <Column footer="Profit:" colSpan={5} footerStyle={{ textAlign: 'right', fontWeight: 'bold' }} />
                <Column  colSpan={2} footer={formatRupee(totalBet - totalWin)} />
                <Column footer='' />
                <Column footer='' />
                <Column footer='' />
            </Row>
        </ColumnGroup>
    );

    const winDetailsBodyTemplate = (rowData) => {
        const { gameName, winDetails } = rowData
        return (
            <>
                <span>
                    <PopoverWin rowData={{gameName: gameName, winDetails: JSON.parse(winDetails)}} />                    
                </span>
            </>
        );
    };

    const betDetailsBodyTemplate = (rowData) => {
        const { gameName, betDetails } = rowData
        return (
            <>
                <span>
                    <PopoverBet rowData={{gameName: gameName, betDetails: JSON.parse(betDetails)}} />                    
                </span>
            </>
        );
    };
    const oldBalanceBodyTemplate = (rowData) => {
        return (
            <>
                <span>
                    {formatRupee(rowData.oldBalance)}                   
                </span>
            </>
        );
    };
    const newBalanceBodyTemplate = (rowData) => {
        return (
            <>
                <span>
                    {formatRupee(rowData.newBalance)}                   
                </span>
            </>
        );
    };
    const timestampBodyTemplate = (rowData) => {
        return (
            <>
                <span>
                    {rowData.timestamp.slice(0, -8)}                   
                </span>
            </>
        );
    };

    const gameResultBodyTemplate = (rowData) => {
        return (
            <>
                <span>
                    <PopoverGameResult rowData={{gameName: rowData.gameName, gameResult: rowData.resultDetails }} />
                </span>
            </>
        );
    };
    return (
        <>
            <DataTable 
                ref={dt} 
                dataKey="uid"
                header={header}
                value={winRecords}
                // filters={filters} 
                // globalFilterFields={['uid', 'roundId','tableId', 'timestamp', 'gameName']}
                paginator
                rows={12}
                showGridlines
                responsiveLayout='false'
                emptyMessage="No records found."
                footerColumnGroup={footerGroup} >
                <Column 
                    header="Player" 
                    field="uid"                     
                    filter 
                    filterMatchMode='contains'
                    filterPlaceholder='search by uid'
                    showFilterMatchModes={false}
                    showFilterOperator={false}
                    showApplyButton={false}
                    showClearButton={true}
                    showAddButton={false}
                    filterMenuStyle={{width: '10%'}}
                    
                />
                <Column header="Round Id"  field="roundId" />
                <Column 
                    header="Table Id"  
                    field="tableId"                     
                    filter 
                    filterMatchMode='contains'
                    filterPlaceholder='search by table'
                    showFilterMatchModes={false}
                    showFilterOperator={false}
                    showApplyButton={false}
                    showClearButton={true}
                    showAddButton={false}
                    filterMenuStyle={{width: '10%'}}
                    
                />
                <Column header="Game Name"  field="gameName" />
                <Column header="Game Result"  field="gameResult" body={gameResultBodyTemplate} />
                <Column header="Bet Amount"  field="betDetails" body={betDetailsBodyTemplate} />
                <Column header="Win Amount"  field="winDetails" body={winDetailsBodyTemplate} />
                <Column header="PrevCredit"  field="oldBalance" body={oldBalanceBodyTemplate}  />
                <Column header="ThenCredit"  field="newBalance" body={newBalanceBodyTemplate} />
                <Column 
                    body={timestampBodyTemplate}                     
                    header="DateTime"  
                    field="timestamp" 
                    filter 
                    filterMatchMode='contains'
                    filterPlaceholder='search by date'
                    showFilterMatchModes={false}
                    showFilterOperator={false}
                    showApplyButton={false}
                    showClearButton={true}
                    showAddButton={false}
                    filterMenuStyle={{width: '10%'}}
                    
                />
            </DataTable>
        </>
    );
}

export default WinRecordsTable
