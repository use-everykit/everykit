import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { AgreementScale, type Agreement } from '@everykit/ui';

const AgreementScaleExample: FC = () => {
  const [workload, setWorkload] = useState<Agreement | undefined>(4);
  const [help, setHelp] = useState<Agreement>();

  return (
    <View style={styles.survey}>
      <AgreementScale
        label="I can finish my work in the time I have."
        value={workload}
        onChange={setWorkload}
      />
      <AgreementScale label="Someone helps me when I am stuck." value={help} onChange={setHelp} />
    </View>
  );
};

const styles = StyleSheet.create({
  survey: { gap: 28 },
});

export { AgreementScaleExample };
