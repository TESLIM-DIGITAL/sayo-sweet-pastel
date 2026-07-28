import { useId } from 'react';
import PropTypes from 'prop-types';

import { cn } from '../../lib/cn';
import Card from '../ui/Card';
import Stack from '../ui/Stack';
import Heading from '../typography/Heading';
import Text from '../typography/Text';

/**
 * Neutral, reusable state for a collection or result with no available items.
 * Callers own the wording and any recovery action, keeping this component free
 * from page-specific business logic.
 */
function EmptyState({
  action,
  children,
  className,
  description,
  headingLevel = 2,
  title,
}) {
  const titleId = useId();

  return (
    <Card
      aria-labelledby={titleId}
      as="section"
      className={cn('empty-state', className)}
      padding="lg"
      variant="muted"
    >
      <Stack align="center" gap="sm">
        <Heading align="center" id={titleId} level={headingLevel} size="3xl">
          {title}
        </Heading>
        {description ? (
          <Text align="center" leading="relaxed" tone="muted">
            {description}
          </Text>
        ) : null}
        {children}
        {action ? <div className="empty-state__action">{action}</div> : null}
      </Stack>
    </Card>
  );
}

EmptyState.propTypes = {
  action: PropTypes.node,
  children: PropTypes.node,
  className: PropTypes.string,
  description: PropTypes.string,
  headingLevel: PropTypes.oneOf([1, 2, 3, 4, 5, 6]),
  title: PropTypes.string.isRequired,
};

export default EmptyState;
