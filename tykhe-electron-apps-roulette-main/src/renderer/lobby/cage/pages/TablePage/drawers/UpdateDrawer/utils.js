import React from "react";
import { Box } from "@chakra-ui/react";
import { adminDrawerUpdateClose, adminTableUpdate } from "../../../../store/slices/admin/adminSlice";
import { socketMessage } from "../../../../store/slices/common/socketSlice";

export const getCardNameFormat = (suit, rank) => {
    let formattedRank = '2'
    switch (rank) {
        case '10':
            formattedRank = 't'; break;
        case 'J':
            formattedRank = 'j'; break;
        case 'Q':
            formattedRank = 'q'; break;
        case 'K':
            formattedRank = 'k'; break;
        case 'A':
            formattedRank = 'a'; break;
        default:
            formattedRank = rank;

    }

    let formattedSuit = 'c'
    switch (suit) {
        case 'Clubs':
            formattedSuit = 'c'; break;
        case 'Diamonds':
            formattedSuit = 'd'; break;
        case 'Hearts':
            formattedSuit = 'h'; break;
        case 'Spades':
            formattedSuit = 's'; break;
        default:
            formattedSuit = 'c'
    }

    return formattedRank + formattedSuit

}

export const getCardColor = (suit) => {
    switch (suit) {
        case 'Clubs': return 'blackAlpha'
        case 'Diamonds': return 'red'
        case 'Hearts': return 'red'
        case 'Spades': return 'blackAlpha'
        default: return 'blackAlpha'
    }
}


const getCardSuitFormat = (suit) => {
    let formattedSuit = 'c'
    switch (suit) {
        case 'Clubs':
            formattedSuit = 'c'; break;
        case 'Diamonds':
            formattedSuit = 'd'; break;
        case 'Hearts':
            formattedSuit = 'h'; break;
        case 'Spades':
            formattedSuit = 's'; break;
        default:
            formattedSuit = 'c'
    }

    return formattedSuit

}

const getCardRankFormat = (rank) => {
    let formattedRank = '2'
    switch (rank) {
        case '10':
            formattedRank = 't'; break;
        case 'J':
            formattedRank = 'j'; break;
        case 'Q':
            formattedRank = 'q'; break;
        case 'K':
            formattedRank = 'k'; break;
        case 'A':
            formattedRank = 'a'; break;
        default:
            formattedRank = rank;//Anything other than 10,J,Q,K,A 

    }

    return formattedRank

}

export const handleOnClickRemovePrevGame = (e, props) => {

    const { dispatch, toast } = props

    dispatch(
        adminTableUpdate({
            MessageType: "REMOVE_PREV_RESULT_COMMAND"
        })
    )

    dispatch(adminDrawerUpdateClose())

    toast({
        title: 'Message Sent.',
        duration: 1000,
        isClosable: true,
        position: 'top-right',
        render: () => (
            <Box color='white' p={1} bg='red.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
                Remove Prev Result Command Sent.
            </Box>
        )
    })
}

export const handleOnClickRemoveAllResults = (e, props) => {

    const { dispatch, toast } = props

    dispatch(
        adminTableUpdate({
            MessageType: "CLEAR_SHOE_COMMAND"
        })
    )

    dispatch(adminDrawerUpdateClose())

    toast({
        title: 'Message Sent.',
        duration: 1000,
        isClosable: true,
        position: 'top-right',
        render: () => (
            <Box color='white' p={1} bg='red.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
                Remove All Results Command Sent.
            </Box>
        )
    })
}

export const handleOnClickSendResult = (e, props) => {

    const { dispatch, toast, winner, roundId } = props

    dispatch(
        adminTableUpdate({
            MessageType: "GAME_RESULT",
            winResult: {
                roundId: roundId,
                WinningHand: winner,
                BaharCards: [],
                AndarCards: [],
                JokerCard: "9d",
            }
        })
    )

    dispatch(adminDrawerUpdateClose())

    toast({
        title: 'Message Sent.',
        duration: 1000,
        isClosable: true,
        position: 'top-right',
        render: () => (
            <Box color='white' p={1} bg='green.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
                Game Result.
            </Box>
        )
    })
}



export const handleOnClickSendCard = (e, props) => {

    const { dispatch, toast, suit, rank } = props

    e.preventDefault();


    const suitFormat = getCardSuitFormat(suit)
    const rankFormat = getCardRankFormat(rank)

    dispatch(
        adminTableUpdate({
            MessageType: "CARD_DRAWN",
            card: suitFormat + rankFormat
        })
    )

    // dispatch(adminDrawerUpdateClose())

    toast({
        title: 'Message Sent.',
        duration: 1000,
        isClosable: true,
        position: 'top-right',
        render: () => (
            <Box color='white' p={1} bg='green.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
                {getCardSuitFormat(suit) + getCardRankFormat(rank)} Card Drawn.
            </Box>
        )
    })
}

function* TestGen1(dispatch) {

    yield dispatch(
        socketMessage({
            gameType: "AndarBahar",
            CardName: "9d",
            MessageType: "Card",
            CardHand: "Joker",
            CardHandValue: 0,
            CardValue: 9,
            timeStamp: "2023-03-27 11:18:19:366",
            RoundTripStartTime: 1679915899366,
            roundId: 60,
        })
    );

    yield dispatch(
        socketMessage({
            MessageType: "PLACE_YOUR_BETS",
            TimerTimeLeft: 13,
            TimerTime: 13,
            gameStep: "confirmTimer",
            timeStamp: "2023-03-27 11:18:19:382",
            RoundTripStartTime: 1679915899366,
            roundId: 60,
        })
    );

    yield dispatch(
        socketMessage({
            MessageType: "NO_MORE_BETS",
            timeStamp: "2023-03-27 11:18:32:399",
            RoundTripStartTime: 1679915899366,
            roundId: 60,
        })
    );


    yield dispatch(
        socketMessage({
            gameType: "AndarBahar",
            CardName: "6d",
            MessageType: "Card",
            CardHand: "Bahar",
            CardValue: 6,
            CardHandValue: 0,
            timeStamp: "2023-03-27 11:18:41:822",
            RoundTripStartTime: 1679915899366,
            roundId: 60,
        })
    );
    yield dispatch(
        socketMessage({
            gameType: "AndarBahar",
            CardName: "6c",
            MessageType: "Card",
            CardHand: "Andar",
            CardHandValue: 0,
            CardValue: 6,
            timeStamp: "2023-03-27 11:18:43:568",
            RoundTripStartTime: 1679915899366,
            roundId: 60,
        })
    );
    yield dispatch(
        socketMessage({
            gameType: "AndarBahar",
            CardName: "8h",
            MessageType: "Card",
            CardHand: "Bahar",
            CardValue: 8,
            CardHandValue: 0,
            timeStamp: "2023-03-27 11:18:45:088",
            RoundTripStartTime: 1679915899366,
            roundId: 60,
        })
    );
    yield dispatch(
        socketMessage({
            gameType: "AndarBahar",
            CardName: "2h",
            MessageType: "Card",
            CardHand: "Andar",
            CardValue: 2,
            CardHandValue: 0,
            timeStamp: "2023-03-27 11:18:46:591",
            RoundTripStartTime: 1679915899366,
            roundId: 60,
        })
    );
    yield dispatch(
        socketMessage({
            gameType: "AndarBahar",
            CardName: "Jc",
            MessageType: "Card",
            CardHand: "Bahar",
            CardValue: 10,
            CardHandValue: 0,
            timeStamp: "2023-03-27 11:18:45:088",
            RoundTripStartTime: 1679915899366,
            roundId: 60,
        })
    );
    yield dispatch(
        socketMessage({
            gameType: "AndarBahar",
            CardName: "3d",
            MessageType: "Card",
            CardHand: "Andar",
            CardValue: 3,
            CardHandValue: 0,
            timeStamp: "2023-03-27 11:18:46:591",
            RoundTripStartTime: 1679915899366,
            roundId: 60,
        })
    );
    yield dispatch(
        socketMessage({
            gameType: "AndarBahar",
            CardName: "Qc",
            MessageType: "Card",
            CardHand: "Bahar",
            CardValue: 10,
            CardHandValue: 0,
            timeStamp: "2023-03-27 11:18:45:088",
            RoundTripStartTime: 1679915899366,
            roundId: 60,
        })
    );
    yield dispatch(
        socketMessage({
            gameType: "AndarBahar",
            CardName: "8s",
            MessageType: "Card",
            CardHand: "Andar",
            CardValue: 8,
            CardHandValue: 0,
            timeStamp: "2023-03-27 11:18:46:591",
            RoundTripStartTime: 1679915899366,
            roundId: 60,
        })
    );
    yield dispatch(
        socketMessage({
            gameType: "AndarBahar",
            CardName: "9c",
            MessageType: "Card",
            CardHand: "Bahar",
            CardValue: 9,
            CardHandValue: 0,
            timeStamp: "2023-03-27 11:18:45:088",
            RoundTripStartTime: 1679915899366,
            roundId: 60,
        })
    );
    yield dispatch(
        socketMessage({
            gameType: "AndarBahar",
            MessageType: "GAME_RESULT",
            GameResults: {
                JokerCard: "9d",
                WinningHand: "Bahar",
                roundId: 60,
                AndarCards: [
                    "6c",
                    "2h",
                    "3d",
                    "8s"
                ],
                BaharCards: [
                    "6d",
                    "8h",
                    "Jc",
                    "Qc",
                    "9c"
                ],
            },
            LastWinners: [
                {
                    OperatorID: "10596005",
                    WinAmount: 2.307452283,
                    Nickname: "Playernkogifac5b6ja"
                },
            ],
            Statistics: {
                JokerStatistics: {
                    Bahar: 77.78,
                    Andar: 22.22
                },
                winPercentages: {
                    Bahar: 53,
                    Andar: 47
                },
                lastWinners: [
                    "Andar",
                    "Andar",
                    "Andar",
                    "Bahar",
                    "Bahar"
                ],
                lastJokers: [
                    "Js",
                    "Ad",
                    "Td",
                    "7s",
                    "9d"
                ]
            },
            timeStamp: "2023-03-27 11:18:45:088",
            RoundTripStartTime: 1679915899366,
        })
    );
}

export const handleOnClickDemo = (e, props) => {
    const { dispatch, toast } = props

    dispatch(adminDrawerUpdateClose())

    const gen1 = TestGen1(dispatch)
    setTimeout(() => {
        gen1.next();
    }, 100);
    setTimeout(() => {
        gen1.next();
    }, 1100);

    setTimeout(() => {
        gen1.next();
    }, 10100);

    setTimeout(() => {
        gen1.next();
    }, 12100);
    setTimeout(() => {
        gen1.next();
    }, 14100);
    setTimeout(() => {
        gen1.next();
    }, 16100);
    setTimeout(() => {
        gen1.next();
    }, 18100);
    setTimeout(() => {
        gen1.next();
    }, 20100);
    setTimeout(() => {
        gen1.next();
    }, 22100);
    setTimeout(() => {
        gen1.next();
    }, 24100);
    setTimeout(() => {
        gen1.next();
    }, 26100);
    setTimeout(() => {
        gen1.next();
    }, 28100);

    //Game Result
    setTimeout(() => {
        gen1.next();
    }, 28200);
}