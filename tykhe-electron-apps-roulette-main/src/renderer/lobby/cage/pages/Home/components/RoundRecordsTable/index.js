import React, { useState, useRef, useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { ColumnGroup } from 'primereact/columngroup';
import { Row } from 'primereact/row';
import { useSelector } from 'react-redux';
import { betTransactionsSelector, roundTransactionsSelector } from '../../../../store/selectors';
import { Button, ButtonGroup, HStack, IconButton, Spacer } from '@chakra-ui/react';
import { DownloadIcon, InfoIcon, InfoOutlineIcon, SearchIcon, ViewIcon } from '@chakra-ui/icons';
import { InputText } from 'primereact/inputtext';
import { FilterMatchMode, FilterOperator } from 'primereact/api';
import { formatRupee } from '../../../../utils/functions/formatRupee';
import PopoverWin from '../PopoverWin';
import PopoverGameResult from '../PopoverGameResult';
import PopoverBetsList from '../PopoverBetsList';
import PopoverWonBetsList from '../PopoverWonBetsList';

const reducePlayersTotal = (playersTotal) => playersTotal.reduce((result, item) => {return result + item[1]}, 0 )   

function RoundRecordsTable() {
    const roundRecords = useSelector(roundTransactionsSelector)
    //for each round record find total bet
    const totalBet  = roundRecords.map(element => {
        return reducePlayersTotal(element.playersTotalBet)
    }).reduce((result, bet) => result + bet, 0 );

    const totalWin  = roundRecords.map(element => {
        return reducePlayersTotal(element.playersTotalWin)
    }).reduce((result, bet) => result + bet, 0 );

    const dt = useRef(null);

    const [filters, setFilters] = useState(null);
    const [globalFilterValue, setGlobalFilterValue] = useState('');

    // useEffect(() => {
    //     initFilters();
    // }, []);

    const cols = [
        { field: 'roundId', header: 'Round' },
        { field: 'tableId', header: 'Table' },
        { field: 'gameName', header: 'Game' },
        { field: 'winningHand', header: 'Winning Hand' },
        { field: 'gameResult', header: 'Game Result' },
        { field: 'playerBetsList', header: 'Bet List' },
        { field: 'playerWonBetsList', header: 'Won Bet List' },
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

                doc.autoTable(exportColumns, roundRecords);
                doc.save(`Player Win Records_${new Date().toLocaleString().replace(',','').replace(' ','_')}.pdf`);
            });
        });
    };

    const exportExcel = () => {
        import('xlsx').then((xlsx) => {
            const worksheet = xlsx.utils.json_to_sheet(roundRecords);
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
            <Row style={{fontSize: '16px'}}>
                <Column footer={`TOTAL(${roundRecords.length}):`} colSpan={2} footerStyle={{ textAlign: 'right', fontSize: '16px' }} />
                <Column footer={formatRupee(totalBet)} footerStyle={{ textAlign: 'left',fontSize: '16px' }} />
                <Column footer={formatRupee(totalWin)} footerStyle={{ textAlign: 'left',fontSize: '16px' }} />
                <Column footer={``} colSpan={3}  footerStyle={{ textAlign: 'left',fontSize: '16px' }} />
            </Row>
            <Row style={{fontSize: '16px'}}>
                <Column footer="PROFIT:" colSpan={2} footerStyle={{ textAlign: 'right', fontSize: '16px' }} />
                <Column footer={`${formatRupee(totalBet - totalWin)}`} colSpan={2} footerStyle={{ textAlign: 'left',fontSize: '16px' }} />
                <Column footer="" colSpan={3} footerStyle={{ textAlign: 'right', fontSize: '16px' }} />
            </Row>
        </ColumnGroup>
    );

    const gameResultBodyTemplate = (rowData) => {
        return (
            <>
                <span>
                    <PopoverGameResult rowData={rowData} />
                </span>
            </>
        );
    };
    const playerBetsListBodyTemplate = (rowData) => {
        return (
            <>
                <span>
                    <PopoverBetsList rowData={rowData} />
                </span>
            </>
        );
    };
    const playerWonBetsListBodyTemplate = (rowData) => {
        return (
            <>
                <span>
                    <PopoverWonBetsList rowData={rowData} />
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

    return (
        <>
            <DataTable 
                ref={dt} 
                dataKey="roundId"
                header={header}
                value={roundRecords}
                filters={filters} 
                globalFilterFields={['roundId','tableId', 'timestamp', 'gameName', ]}
                paginator
                rows={12}
                showGridlines
                responsiveLayout='false'
                emptyMessage="No records found."
                footerColumnGroup={footerGroup} >
                <Column 
                    header="Round Id"  
                    field="roundId"                      
                    filter 
                    filterMatchMode='contains'
                    filterPlaceholder='search by round'
                    showFilterMatchModes={false}
                    showFilterOperator={false}
                    showApplyButton={false}
                    showClearButton={true}
                    showAddButton={false}
                    filterMenuStyle={{width: '10%'}}
                    
                />
                <Column header="Game Result"  field="gameResult" body={gameResultBodyTemplate} />
                <Column header="Bets List"  field="playerBetsList" body={playerBetsListBodyTemplate} />
                <Column header="Won Bets List"  field="playerWonBetsList" body={playerWonBetsListBodyTemplate} />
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

export default RoundRecordsTable
