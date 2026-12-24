import { useCallback, useEffect, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent } from 'react';
import { projectKeys, projects } from '@/lib/portfolio';
import type { Category, ProjectKey } from '@/lib/portfolio';

export type PortfolioModal = 'project' | 'contact' | 'notes';

export function usePortfolio() {
    const [category, setCategory] = useState<Category>('web');
    const [selectedProject, setSelectedProject] = useState<ProjectKey>('kwena');
    const [modal, setModal] = useState<PortfolioModal | null>(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const [emailDraft, setEmailDraft] = useState<string | null>(null);
    const [carousel, setCarousel] = useState({ index: 0, visible: 2 });
    const trackRef = useRef<HTMLDivElement>(null);
    const projectOrder = projectKeys.filter(
        (key) => projects[key].category === category,
    );
    const projectPosition = projectOrder.indexOf(selectedProject);
    const project = projects[selectedProject];

    const measure = useCallback(() => {
        const track = trackRef.current;
        if (!track) return;
        const slides = [...track.children].filter(
            (el) => !(el as HTMLElement).hidden,
        ) as HTMLElement[];
        const style = getComputedStyle(track);
        const step =
            slides.length > 1
                ? slides[1].offsetLeft - slides[0].offsetLeft
                : track.clientWidth;
        const visible =
            slides.length < 2
                ? 1
                : Math.max(
                      1,
                      Math.min(
                          slides.length,
                          Math.round(
                              (track.clientWidth -
                                  parseFloat(style.paddingLeft) * 2 +
                                  parseFloat(style.columnGap)) /
                                  step,
                          ),
                      ),
                  );
        const max = Math.max(0, slides.length - visible);
        const atEnd =
            max > 0 &&
            track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
        const index = atEnd
            ? max
            : Math.min(max, Math.round(track.scrollLeft / step));
        setCarousel((previous) =>
            previous.index === index && previous.visible === visible
                ? previous
                : { index, visible },
        );
    }, []);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        track.scrollTo({ left: 0, behavior: 'instant' });
        let frame = requestAnimationFrame(measure);
        const update = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(measure);
        };
        const observer = new ResizeObserver(update);
        observer.observe(track);
        track.addEventListener('scroll', update, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            track.removeEventListener('scroll', update);
        };
    }, [category, measure]);

    useEffect(() => {
        document.body.classList.toggle('locked', modal !== null);
        return () => document.body.classList.remove('locked');
    }, [modal]);

    useEffect(() => {
        const close = (event: globalThis.KeyboardEvent) => {
            if (event.key === 'Escape') setMenuOpen(false);
        };
        document.addEventListener('keydown', close);
        return () => document.removeEventListener('keydown', close);
    }, []);

    function chooseCategory(next: Category) {
        setCategory(next);
        setMenuOpen(false);
    }

    function go(direction: number) {
        const track = trackRef.current;
        if (!track) return;
        const slides = [...track.children].filter(
            (el) => !(el as HTMLElement).hidden,
        ) as HTMLElement[];
        const next = Math.max(
            0,
            Math.min(
                slides.length - carousel.visible,
                carousel.index + direction,
            ),
        );
        track.scrollTo({
            left: slides[next].offsetLeft - slides[0].offsetLeft,
        });
    }

    function galleryKeyDown(event: KeyboardEvent<HTMLDivElement>) {
        if (event.target !== event.currentTarget) return;
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            go(event.key === 'ArrowRight' ? 1 : -1);
        }
    }

    function serviceKeyDown(event: KeyboardEvent<HTMLDivElement>) {
        const tabs = [
            ...event.currentTarget.querySelectorAll<HTMLButtonElement>(
                '[role=tab]',
            ),
        ];
        const index = tabs.findIndex((tab) => tab.dataset.cat === category);
        const next = {
            ArrowDown: (index + 1) % tabs.length,
            ArrowRight: (index + 1) % tabs.length,
            ArrowUp: (index - 1 + tabs.length) % tabs.length,
            ArrowLeft: (index - 1 + tabs.length) % tabs.length,
            Home: 0,
            End: tabs.length - 1,
        }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        chooseCategory(tabs[next].dataset.cat as Category);
        tabs[next].focus();
        tabs[next].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }

    function openProject(key: ProjectKey) {
        setSelectedProject(key);
        setModal('project');
    }

    function stepProject(direction: number) {
        const next = projectOrder[projectPosition + direction];
        if (next) setSelectedProject(next);
    }

    function projectKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            stepProject(event.key === 'ArrowRight' ? 1 : -1);
        }
    }

    function dismissDialog(kind: PortfolioModal) {
        setModal((current) => (current === kind ? null : current));
    }

    function submitEnquiry(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const values = new FormData(event.currentTarget);
        const message = values.get('message') as string;
        const person = values.get('person') as string;
        const email = values.get('email') as string;
        const body = `Hello OMKOM,\n\n${message}\n\nFrom: ${person}\nEmail: ${email}`;
        setEmailDraft(
            `mailto:kenna@omkom.co.bw?subject=${encodeURIComponent('OMKOM project enquiry')}&body=${encodeURIComponent(body)}`,
        );
    }

    return {
        category,
        chooseCategory,
        selectedProject,
        project,
        projectOrder,
        projectPosition,
        modal,
        openProject,
        openContact: () => setModal('contact'),
        openNotes: () => setModal('notes'),
        dismissDialog,
        stepProject,
        projectKeyDown,
        trackRef,
        carousel,
        go,
        galleryKeyDown,
        serviceKeyDown,
        menuOpen,
        toggleMenu: () => setMenuOpen((open) => !open),
        submitEnquiry,
        emailDraft,
    };
}
