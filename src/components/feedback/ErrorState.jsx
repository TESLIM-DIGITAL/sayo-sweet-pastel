import { useId } from 'react';
import PropTypes from 'prop-types';

import { cn } from '../../lib/cn';
import Card from '../ui/Card';
import Stack from '../ui/Stack';
import Heading from '../typography/Heading';
import Text from '../typography/Text';

/**
 * Accessible recovery state for errors that prevent a region from rendering.
 * Callers provide the context-specific copy and optional retry action.
 */
function ErrorState({
  action,
  className,
  description,
  headingLevel = 2,
  title = 'Something went wrong',
}) {
  const titleId = useId();

  return (
    <Card
      aria-labelledby={titleId}
      as="section"
      className={cn('error-state', className)}
      padding="lg"
      role="alert"
      variant="accent"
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
        {action ? <div className="error-state__action">{action}</div> : null}
      </Stack>
    </Card>
  );
}

ErrorState.propTypes = {
  action: PropTypes.node,
  className: PropTypes.string,
  description: PropTypes.string,
  headingLevel: PropTypes.oneOf([1, 2, 3, 4, 5, 6]),
  title: PropTypes.string,
};

export default ErrorState;
