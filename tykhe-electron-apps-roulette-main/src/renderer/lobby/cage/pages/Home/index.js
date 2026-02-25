import React from 'react'
import { AttendantButtonArea, Container, DateAndTime, Header, ServerStatus, SoftwareVersion, TableArea, TykheLogoImg,} from './style'

import SuperAdmin from './modals/SuperAdmin'
import { Button, HStack } from '@chakra-ui/react'
import { useDispatch, useSelector } from 'react-redux'
import { cashierOn, superAdminOn } from '../../store/slices/admin/cageSlice'
import LobbyView from '../LobbyView'
import Clock from '../../primitives/Clock/Clock'
import Cashier from './modals/Cashier'
import Configuration from './modals/Configuration'
import BetRecords from './modals/BetRecords'
import CashRecords from './modals/CashRecords'
import WinRecords from './modals/WinRecords'
import RoundRecords from './modals/RoundRecords'
import LogRecords from './modals/LogRecords'
import ClearRecords from './modals/ClearRecords'
import ChangePassword from './modals/ChangePassword'
import ClearRecordsAlert from './alerts/ClearRecordsAlert'

const CLOCK_FORMAT = 'hh:mm:ss a'; // eslint-disable-next-line

function Home() {
    var today = new Date();
    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
    var yyyy = today.getFullYear();
    
    const date = mm + '/' + dd + '/' + yyyy;

    const dispatch = useDispatch()
    const {status, msgs}  = useSelector((state) => state.socket)
  
    return (
        <Container>
            <Header>Backend App</Header>
            <TykheLogoImg />

            <TableArea>
                <LobbyView />
            </TableArea>

            <ClearRecordsAlert />

            <DateAndTime>{date} <Clock format={CLOCK_FORMAT}></Clock></DateAndTime>
            <SoftwareVersion>SW Version: 23.10.11</SoftwareVersion>
            <ServerStatus>
                Socket: {
                        status != "OK" ?
                        <span style={{color:'red', fontWeight: 'bold'}}>{status}</span>
                        :<span style={{color:'green', fontWeight: 'bold'}}>{status}</span>
                    }
                    <span style={{color:'white'}}>({msgs.length})</span>

            </ServerStatus>

            <AttendantButtonArea>
                <HStack spacing={'30px'}>
                    <Button size={'lg'} style={{fontSize: '2rem'}} colorScheme='gray' onClick={() => dispatch(superAdminOn())}>Attendant</Button>
                    <Button size={'lg'} style={{fontSize: '2rem'}} colorScheme='gray' onClick={() => dispatch(cashierOn())} >Cashier </Button>
                </HStack>
            </AttendantButtonArea>

            <SuperAdmin />
            <Cashier />
            <Configuration />
            <BetRecords />
            <CashRecords />
            <WinRecords />
            <RoundRecords />
            <LogRecords />
            <ClearRecords />
            <ChangePassword />

        </Container>
    )
}

export default Home
