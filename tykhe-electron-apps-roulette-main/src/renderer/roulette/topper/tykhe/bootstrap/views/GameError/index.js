import React, { useEffect } from 'react';
import { object, bool, func } from 'prop-types';
import { connect, useDispatch, useSelector } from 'react-redux';
import { applySpec, compose, prop, path } from 'ramda';
import useIntl from "../../hooks/useIntl";
import { Container, Message, Title, Description, Action, iconClassName, Link } from './style';

import bgImg from './assets/error_background.jpg';

import { maintenanceIcon, warningIcon } from '../../../utils/helpers/icons'
import { Icon, createPortalComponent } from '../../../primitives/index';

import { analyticsActions } from '../../store/slices';
import { menuActions } from '../../store/slices';
import { configActions } from '../../store/slices';

const Portal = createPortalComponent('game-error-container');

const GameError = (props) => {

    //Reactive Values = Props + Reactive States + Local Values
    const { error = {} } = props
    const dispatch = useDispatch();
    const canGoHome = useSelector(compose(prop('home'), prop('widgets'), prop('config')))
    const { title, description, homeLabel, goBack, } = useIntl({
        keys: {
            title: error.title || "errors.title_".concat(error.code),
            description: error.description || "errors.desc_".concat(error.code),
            homeLabel: error.actionLabel || 'general.home',
            goBack: 'general.go_back'
        },
    });

    //Event Handlers(2)
    // - Manual Triggered
    // - Contain Side Effects(that change program state) caused by specific user actions
    // - can read reactive values without reacting to their changes
    function onClickGoHome() {
        dispatch(analyticsActions.analyticsPush({ error_id: error.code, click_type: 'home' }));
        dispatch(menuActions.homeRequest());
    }
    function onClickGoBack() {
        dispatch(analyticsActions.analyticsPush({ error_id: error.code, click_type: 'back' }));
        location.reload()
    }

    //Reactive Effects


    //Reactive Rendering Code, where you describe the UI
    // - Return JSX based on ...
    if (!error.code) return null;

    return (
        <Portal>
            <Container style={{ backgroundImage: `url(${bgImg})` }}>
                <Message>
                    <Icon
                        svg={error.code === 111 ? maintenanceIcon : warningIcon}
                        size={91}
                        className={iconClassName}
                        disabled={true}
                    />
                    <Title>{title}</Title>
                    <Description dangerouslySetInnerHTML={{ __html: description }} />
                </Message>
                {canGoHome ? <Action onClick={onClickGoHome}>{homeLabel}</Action>: <Link onClick={onClickGoBack} href={"#"}>{goBack}</Link>}
            </Container>
        </Portal>
    )
}



export default GameError

