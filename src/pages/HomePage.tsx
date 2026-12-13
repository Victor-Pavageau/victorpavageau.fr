import React from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { ThemeContextValue } from '../helpers/ThemeHelper';
import { useTheme } from '../hooks/useTheme';

function HomePage(): React.JSX.Element {
  const {t} = useTranslation();
  const { theme }: ThemeContextValue = useTheme();

  return (
    <div className='h-[75vh] max-w-6xl mx-auto flex flex-col md:gap-4 md:flex-row'>
      <div className='flex-1 w-full justify-center text-center md:text-start md:justify-normal'>
        <span className='rounded-full bg-surface p-2 px-4 flex w-fit text-sm sm:text-base lg:text-lg'>
          {t('pages.homepage.welcome')}
        </span>
        <h1 className='mt-6 md:mt-10'>
          {t('pages.homepage.job-title')}
        </h1>
        <div className='md:mt-10 leading-7'>
          <span className='relative text-muted font-semibold text-base sm:text-lg lg:text-xl'>
            <Trans
              i18nKey='pages.homepage.short-introduction'
              components={{highlight: <span className="text-primary" />}}
            />
            <span className='absolute bottom-0 ml-1 text-accent-2 font-bold select-none text-2xl sm:text-3xl lg:text-4xl'>
              .
            </span>
          </span>
        </div>
      </div>
      <div className="relative flex-1 w-full justify-center text-center align-middle">
        <img
          className="w-full image-halo select-none"
          src={`./assets/pictures/${theme}.webp`}
          alt="Victor Pavageau"
        />
      </div>
    </div>
  );
}

export default HomePage;
