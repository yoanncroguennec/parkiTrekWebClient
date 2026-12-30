'use client';

import { FiArrowUpRight, FiCheck, FiShoppingCart } from 'react-icons/fi';

import Image from 'next/image';

import type { Equipment } from '../../types/equipment.types';

import { setPurchasedStatus } from '../../utils/equipment-storage';

import {
  ProductCard,
  ProductImage,
  ProductContent,
  ProductBrand,
  ProductTitle,
  ProductDescription,
  ProductPurpose,
  SmallLabel,
  PurposeText,
  UsageList,
  UsageChip,
  ProductFooter,
  ProductPrice,
  PriceNote,
  ProductButton,
  PurchaseChip,
} from './ProductItem.Styles';

interface ProductItemProps {
  item: Equipment;
  index: number;
  isPurchased: boolean;
}

export default function ProductItem({
  item,
  index,
  isPurchased,
}: ProductItemProps) {
  const handlePurchaseToggle = () => {
    setPurchasedStatus(item.id, !isPurchased);
  };

  return (
    <ProductCard>
      <PurchaseChip
        label={isPurchased ? 'Acheté' : 'À acheter'}
        icon={
          isPurchased ? <FiCheck size={14} /> : <FiShoppingCart size={14} />
        }
        purchased={isPurchased}
        onClick={handlePurchaseToggle}
        clickable
      />

      <ProductImage>
        <Image
          className="product-image"
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          priority={index < 2}
        />
      </ProductImage>

      <ProductContent>
        <ProductBrand>
          {item.brand} / {item.category}
        </ProductBrand>

        <ProductTitle>{item.name}</ProductTitle>

        <ProductDescription>{item.description}</ProductDescription>

        <ProductPurpose>
          <SmallLabel>Pourquoi cet équipement ?</SmallLabel>

          <PurposeText>{item.reason}</PurposeText>
        </ProductPurpose>

        <div style={{ marginTop: 20 }}>
          <SmallLabel>Utilisation pour Parki Trek</SmallLabel>

          <UsageList>
            {item.usage.map((use) => (
              <UsageChip key={use} label={use} />
            ))}
          </UsageList>
        </div>

        <ProductFooter>
          <div>
            <ProductPrice>{item.price.toLocaleString('fr-FR')} €</ProductPrice>

            <PriceNote>{item.priceLabel}</PriceNote>
          </div>

          <ProductButton
            component="a"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            endIcon={<FiArrowUpRight />}
          >
            Découvrir
          </ProductButton>
        </ProductFooter>
      </ProductContent>
    </ProductCard>
  );
}
