import { useEffect, useRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import type { PortfolioModal } from '@/hooks/use-portfolio';

type Props = Omit<ComponentPropsWithoutRef<'dialog'>, 'open' | 'onClose'> & {
    kind: PortfolioModal;
    modal: PortfolioModal | null;
    onDismiss: () => void;
};

export function PortfolioDialog({
    kind,
    modal,
    onDismiss,
    children,
    ...props
}: Props) {
    const ref = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        if (modal === kind && !dialog.open) dialog.showModal();
        if (modal !== kind && dialog.open) dialog.close();
    }, [kind, modal]);

    return (
        <dialog
            {...props}
            ref={ref}
            onClose={onDismiss}
            onCancel={onDismiss}
            onClick={(event) => {
                if (event.target !== event.currentTarget) return;
                const rect = event.currentTarget.getBoundingClientRect();
                if (
                    event.clientX < rect.left ||
                    event.clientX > rect.right ||
                    event.clientY < rect.top ||
                    event.clientY > rect.bottom
                )
                    onDismiss();
            }}
        >
            {children}
        </dialog>
    );
}
