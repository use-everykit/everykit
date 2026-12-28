import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '@everykit/ui';

import { Breadcrumbs } from './Breadcrumbs';
import { type Crumb } from './PageHead';
import { Prose } from './Prose';

interface ArticleProps {
  readonly title: string;
  readonly summary: string;
  /** The pages above this one, from the top down. */
  readonly above?: readonly Crumb[];
  readonly children: ReactNode;
}

const Article: FC<ArticleProps> = ({ title, summary, above = [], children }) => (
  <View role="article" style={styles.article}>
    <View style={styles.top}>
      {above.length > 0 && <Breadcrumbs pages={above} />}
      <Text variant="display" role="heading" aria-level={1}>
        {title}
      </Text>
      <Prose size="large" color="muted">
        {summary}
      </Prose>
    </View>
    {children}
  </View>
);

const styles = StyleSheet.create({
  article: { gap: 48 },
  top: { gap: 12 },
});

export { Article };
