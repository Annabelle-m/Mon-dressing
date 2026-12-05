import { Navigate, createBrowserRouter } from 'react-router-dom';
import { ROUTES } from '@/core/constants/routes';
import { RequireAuth } from '@/features/auth/components/RequireAuth';
import { ResetPasswordScreen } from '@/features/auth/screens/ResetPasswordScreen';
import { LoginScreen } from '@/features/auth/screens/LoginScreen';
import { FavoritesScreen } from '@/features/favorites/screens/FavoritesScreen';
import { HomeScreen } from '@/features/home/screens/HomeScreen';
import { ComposeOutfitScreen } from '@/features/outfits/screens/ComposeOutfitScreen';
import { CreateOutfitScreen } from '@/features/outfits/screens/CreateOutfitScreen';
import { OutfitDetailScreen } from '@/features/outfits/screens/OutfitDetailScreen';
import { OutfitsScreen } from '@/features/outfits/screens/OutfitsScreen';
import { HiddenCategoriesScreen } from '@/features/visibility/screens/HiddenCategoriesScreen';
import { MorphologyScreen } from '@/features/morphology/screens/MorphologyScreen';
import { LegalScreen } from '@/features/profile/screens/LegalScreen';
import { ProfileScreen } from '@/features/profile/screens/ProfileScreen';
import { StylistScreen } from '@/features/stylist/screens/StylistScreen';
import { ForgottenScreen } from '@/features/usage/screens/ForgottenScreen';
import { GarmentDetailScreen } from '@/features/wardrobe/screens/GarmentDetailScreen';
import { AddGarmentScreen } from '@/features/wardrobe/screens/AddGarmentScreen';
import { WardrobeScreen } from '@/features/wardrobe/screens/WardrobeScreen';
import { AppLayout } from './AppLayout';

export const router = createBrowserRouter([
  { path: ROUTES.login, element: <LoginScreen /> },
  { path: ROUTES.resetPassword, element: <ResetPasswordScreen /> },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: ROUTES.home, element: <HomeScreen /> },
          { path: ROUTES.wardrobe, element: <WardrobeScreen /> },
          { path: ROUTES.wardrobeAdd, element: <AddGarmentScreen /> },
          { path: ROUTES.wardrobeForgotten, element: <ForgottenScreen /> },
          { path: ROUTES.garmentDetail, element: <GarmentDetailScreen /> },
          { path: ROUTES.outfits, element: <OutfitsScreen /> },
          { path: ROUTES.outfitNew, element: <CreateOutfitScreen /> },
          { path: ROUTES.outfitCompose, element: <ComposeOutfitScreen /> },
          { path: ROUTES.outfitDetail, element: <OutfitDetailScreen /> },
          { path: ROUTES.stylist, element: <StylistScreen /> },
          { path: ROUTES.favorites, element: <FavoritesScreen /> },
          { path: ROUTES.profile, element: <ProfileScreen /> },
          { path: ROUTES.morphology, element: <MorphologyScreen /> },
          { path: ROUTES.hiddenCategories, element: <HiddenCategoriesScreen /> },
          { path: ROUTES.legal, element: <LegalScreen /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to={ROUTES.home} replace /> },
]);
