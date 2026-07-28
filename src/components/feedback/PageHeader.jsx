import { useId } from 'react';
import PropTypes from 'prop-types';

import { cn } from '../../lib/cn';
import Stack from '../ui/Stack';
import Heading from '../typography/Heading';
import Label from '../typography/Label';
import Text from '../typography/Text';

/**
 * Consistent page-introduction block. It owns only introductory hierarchy;
 * callers remain responsible for placing it in their page's main landmark and
 * composing it with Section or Container.
 */
function PageHeader({
  actions,
  align = 'left',
  className,
  description,
  eyebrow,
  headingLevel = 1,
  title,
}) {
  const titleId = useId();

  return (
    <header
      aria-labelledby={titleId}
      className={cn('page-header', `page-header--align-${align}`, className)}
    >
      <Stack align={align === 'center' ? 'center' : 'stretch'} gap="sm">
        {eyebrow ? (
          <Label as="p" className="page-header__eyebrow" tone="muted">
            {eyebrow}
          </Label>
        ) : null}
        <Heading align={align} id={titleId} level={headingLevel}>
          {title}
        </Heading>
        {description ? (
          <Text align={align} leading="relaxed" size="lg" tone="muted">
            {description}
          </Text>
        ) : null}
        {actions ? <div className="page-header__actions">{actions}</div> : null}
      </Stack>
    </header>
  );
}

PageHeader.propTypes = {
  actions: PropTypes.node,
  align: PropTypes.oneOf(['left', 'center', 'right']),
  className: PropTypes.string,
  description: PropTypes.string,
  eyebrow: PropTypes.node,
  headingLevel: PropTypes.oneOf([1, 2, 3, 4, 5, 6]),
  title: PropTypes.string.isRequired,
};

export default PageHeader;
