import Select from 'antd/es/select';
import type { i18n } from 'i18next';
import type { JSX } from 'react';
import { useTranslation } from 'react-i18next';
import type { Language } from '../i18n';
import { AVAILABLE_LANGUAGES } from '../i18n';

function LanguageSelector(): JSX.Element {
  const { i18n }: { i18n: i18n } = useTranslation();

  function changeLanguage(value: string): void {
    i18n.changeLanguage(value);
  }

  const defaultValue: Language =
    AVAILABLE_LANGUAGES.find((l: Language) => l.value === i18n.language) ?? AVAILABLE_LANGUAGES[0];

  return (
    <div className='inline-flex items-center justify-center p-0 text-text'>
      <Select
        defaultValue={(defaultValue.label, defaultValue.value)}
        onChange={changeLanguage}
        size='large'
        variant='borderless'
        options={AVAILABLE_LANGUAGES.map((l: Language) => ({
          label: l.label,
          value: l.value,
        }))}
      />
    </div>
  );
}

export default LanguageSelector;