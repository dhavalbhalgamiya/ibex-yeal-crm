import React from 'react';
import { Row, Col } from 'reactstrap';
import BreadCrumbs from '../../@vuexy/breadCrumbs/BreadCrumb';
import AvatarDefault from './AvatarDefault';
import AvatarSizes from './AvatarSizes';
import AvatarColors from './AvatarColors';
import AvatarBadges from './AvatarBadge';
import AvatarIcons from './AvatarIcons';
import AvatarStatus from './AvatarStatus';
import Prism from 'prismjs';
import 'prismjs/components/prism-jsx.min';
class Avatar extends React.Component {
  componentDidMount() {
    Prism.highlightAll();
  }
  render() {
    return (
      <React.Fragment>
        <BreadCrumbs
          breadCrumbTitle='Avatar'
          breadCrumbParent='Extra Components'
          breadCrumbActive='Avatar'
        />
        <Row className='match-height'>
          <Col xl='6' lg='12'>
            <AvatarDefault />
          </Col>
          <Col xl='6' lg='12'>
            <AvatarSizes />
          </Col>
          <Col xl='6' lg='12'>
            <AvatarColors />
          </Col>
          <Col xl='6' lg='12'>
            <AvatarBadges />
          </Col>
          <Col xl='6' lg='12'>
            <AvatarIcons />
          </Col>
          <Col xl='6' lg='12'>
            <AvatarStatus />
          </Col>
        </Row>
      </React.Fragment>
    );
  }
}
export default Avatar;

/* eslint-disable */
// ** React Imports
// import { forwardRef, React } from 'react';

// // ** Third Party Components
// import Proptypes from 'prop-types';
// import { Badge } from 'reactstrap';
// import classnames from 'classnames';

// const Avatar = forwardRef((props, ref) => {
//   // ** Props
//   const {
//     color,
//     className,
//     imgClassName,
//     initials,
//     size,
//     badgeUp,
//     content,
//     icon,
//     badgeColor,
//     badgeText,
//     img,
//     imgHeight,
//     imgWidth,
//     status,
//     tag: Tag,
//     contentStyles,
//     ...rest
//   } = props;

//   // ** Function to extract initials from content
//   const getInitials = (str) => {
//     const results = [];
//     const wordArray = str.split(' ');
//     wordArray.forEach((e) => {
//       results.push(e[0]);
//     });
//     return results.join('');
//   };

//   return (
//     <Tag
//       className={classnames('avatar', {
//         [className]: className,
//         [`bg-${color}`]: color,
//         [`avatar-${size}`]: size,
//       })}
//       ref={ref}
//       {...rest}
//     >
//       {img === false || img === undefined ? (
//         <span
//           className={classnames('avatar-content', {
//             'position-relative': badgeUp,
//           })}
//           style={contentStyles}
//         >
//           {initials ? getInitials(content) : content}

//           {icon || null}
//           {badgeUp ? (
//             <Badge
//               color={badgeColor || 'primary'}
//               className='badge-sm badge-up'
//               pill
//             >
//               {badgeText || '0'}
//             </Badge>
//           ) : null}
//         </span>
//       ) : (
//         <img
//           className={classnames({
//             [imgClassName]: imgClassName,
//           })}
//           src={img}
//           alt='avatarImg'
//           height={imgHeight && !size ? imgHeight : 32}
//           width={imgWidth && !size ? imgWidth : 32}
//         />
//       )}
//       {status ? (
//         <span
//           className={classnames({
//             [`avatar-status-${status}`]: status,
//             [`avatar-status-${size}`]: size,
//           })}
//         />
//       ) : null}
//     </Tag>
//   );
// });

// export default Avatar;

// // ** PropTypes
// Avatar.propTypes = {
//   imgClassName: Proptypes.string,
//   className: Proptypes.string,
//   src: Proptypes.string,
//   tag: Proptypes.oneOfType([Proptypes.func, Proptypes.string]),
//   badgeUp: Proptypes.bool,
//   content: Proptypes.string,
//   icon: Proptypes.node,
//   contentStyles: Proptypes.object,
//   badgeText: Proptypes.string,
//   imgHeight: Proptypes.oneOfType([Proptypes.string, Proptypes.number]),
//   imgWidth: Proptypes.oneOfType([Proptypes.string, Proptypes.number]),
//   size: Proptypes.oneOf(['sm', 'lg', 'xl']),
//   status: Proptypes.oneOf(['online', 'offline', 'away', 'busy']),
//   badgeColor: Proptypes.oneOf([
//     'primary',
//     'secondary',
//     'success',
//     'danger',
//     'info',
//     'warning',
//     'dark',
//     'light-primary',
//     'light-secondary',
//     'light-success',
//     'light-danger',
//     'light-info',
//     'light-warning',
//     'light-dark',
//   ]),
//   color: Proptypes.oneOf([
//     'primary',
//     'secondary',
//     'success',
//     'danger',
//     'info',
//     'warning',
//     'dark',
//     'light-primary',
//     'light-secondary',
//     'light-success',
//     'light-danger',
//     'light-info',
//     'light-warning',
//     'light-dark',
//   ]),
//   initials(props) {
//     if (props.initials && props.content === undefined) {
//       return new Error('content prop is required with initials prop.');
//     }
//     if (props.initials && typeof props.content !== 'string') {
//       return new Error('content prop must be a string.');
//     }
//     if (typeof props.initials !== 'boolean' && props.initials !== undefined) {
//       return new Error('initials must be a boolean!');
//     }
//   },
// };

// // ** Default Props
// Avatar.defaultProps = {
//   tag: 'div',
// };
