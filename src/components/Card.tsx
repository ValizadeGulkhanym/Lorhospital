type CardProps = {
image?: string;
imageAlt?: string;
title?: string;
subtitle?: string;
description?: string;
className?: string;
children?: React.ReactNode;
onClick?: () => void;
};

const Card = ({
image,
imageAlt,
title,
subtitle,
description,
className = "",
children,
onClick,
}: CardProps) => {
return (
<div className={`card ${className}`} onClick={onClick}>
{image && <img src={image} alt={imageAlt ?? title ?? "card"} />}
{title && <div className="name">{title}</div>}
{subtitle && <div className="specialty">{subtitle}</div>}
{description && <div className="role">{description}</div>}
{children}
</div>
);
};

export default Card;
