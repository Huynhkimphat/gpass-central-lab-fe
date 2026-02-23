import { Section } from './section';
import { PublicDetailItem } from './public-detail-item';

interface PublicDetailSectionProps {
  nickname: string;
  thFullName: string;
  enFullName: string;
  email: string;
  lastLogin: string;
  loginMethod: string;
  loginCredential: string;
  farmName: string;
  farmAddress: string;
  experience?: string;
  province?: string;
}

export const PublicDetailSection = ({
  nickname,
  thFullName,
  enFullName,
  email,
  lastLogin,
  loginMethod,
  loginCredential,
  farmName,
  farmAddress,
  experience,
  province,
}: PublicDetailSectionProps) => {
  // Mock translation function for now to match the user's provided structure
  const t = (key: string) => {
    const translations: Record<string, string> = {
      nickname: 'Nickname',
      thFullName: 'Full Name (Thai)',
      enFullName: 'Full Name (English)',
      email: 'Email Address',
      lastLogin: 'Last Login',
      loginMethod: 'Login Method',
      loginCredential: 'Login Credential',
      province: 'Province',
      farmName: 'Farm Name',
      farmAddress: 'Farm Address',
      experience: 'Experience',
    };
    return translations[key] || key;
  };

  return (
    <Section title='Public Profile'>
      <div className='grid grid-cols-2 gap-x-12 gap-y-6'>
        <PublicDetailItem title={t('nickname')} value={nickname} />
        <PublicDetailItem title={t('thFullName')} value={thFullName} />
        <PublicDetailItem title={t('enFullName')} value={enFullName} />
        <PublicDetailItem title={t('email')} value={email} />
        <PublicDetailItem title={t('lastLogin')} value={lastLogin} />
        <PublicDetailItem title={t('loginMethod')} value={loginMethod} />
        <PublicDetailItem title={t('loginCredential')} value={loginCredential} />
        <PublicDetailItem title={t('province')} value={province || ''} />
        <PublicDetailItem title={t('farmName')} value={farmName} />
        <PublicDetailItem title={t('farmAddress')} value={farmAddress} />
        <div className='col-span-2'>
          <PublicDetailItem title={t('experience')} value={experience || ''} />
        </div>
      </div>
    </Section>
  );
};
