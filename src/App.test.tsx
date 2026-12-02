import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { LetterGlitch } from './components/LetterGlitch';
import { LightInMotionStage } from './components/ShinyText';

describe('Praneet K Portfolio Website', () => {
  it('renders hero identity, Letter Glitch background, resume link, and all 5 projects', () => {
    render(<App />);

    expect(screen.getByTestId('letter-glitch-stage')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Praneet K');
    expect(screen.getAllByRole('link', { name: /resume/i }).length).toBeGreaterThan(0);

    expect(screen.getByText('Student Attendance Management System')).toBeInTheDocument();
    expect(screen.getByText('E-commerce Website with Payment System')).toBeInTheDocument();
    expect(screen.getByText('Crowd-Triggered Dynamic Bus Deployment System')).toBeInTheDocument();
    expect(screen.getByText('Interactive Wedding Invitation Website')).toBeInTheDocument();
    expect(screen.getByText('Portfolio Website (v1)')).toBeInTheDocument();
  });

  it('toggles Letter Glitch background from the settings menu and updates active spotlight item', () => {
    render(<App />);

    const projectsNav = screen.getByRole('link', { name: 'Projects' });
    fireEvent.click(projectsNav);
    expect(projectsNav).toHaveAttribute('aria-current', 'page');

    expect(screen.getByTestId('letter-glitch-stage')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /open menu and settings/i }));
    expect(screen.getByRole('menu', { name: /site controls/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('menuitem', { name: /pause glitch background/i }));
    expect(screen.queryByTestId('letter-glitch-stage')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('menuitem', { name: /enable glitch background/i }));
    expect(screen.getByTestId('letter-glitch-stage')).toBeInTheDocument();
  });

  it('supports lightweight ?card mode in LetterGlitch with restrained Kexsio stage chrome', () => {
    render(<LetterGlitch cardMode showStageChrome />);

    const stage = screen.getByTestId('letter-glitch-stage');
    expect(stage).toHaveAttribute('data-card-mode', 'true');
    expect(screen.getByText(/Kexsio \/\/ Letter Glitch/i)).toBeInTheDocument();
    expect(screen.getByText('card-mode')).toBeInTheDocument();
  });

  it('renders the Light in Motion continuous shiny typography stage', () => {
    render(<LightInMotionStage />);

    expect(screen.getByTestId('light-in-motion-stage')).toBeInTheDocument();
    expect(screen.getByText('CONTINUOUS LUMINOUS TYPOGRAPHY')).toBeInTheDocument();
    expect(screen.getAllByText('NEW MOTION DROP').length).toBe(2);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('LIGHT IN MOTION');
    expect(screen.getByText('MICRO INTERACTION SERIES')).toBeInTheDocument();
    expect(screen.getByText('LIGHT PASS 06')).toBeInTheDocument();
    expect(screen.getByText('CONTINUOUS SHEEN')).toBeInTheDocument();
    expect(screen.getByText('LOOP ACTIVE')).toBeInTheDocument();
  });

  it('navigates skills and projects coverflow carousels with circular arrows', () => {
    render(<App />);

    expect(screen.getByText('Layer 01')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /next in technical skills coverflow/i }));
    expect(screen.getByText('Layer 02')).toBeInTheDocument();

    expect(screen.getByText('Project 01')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /next in projects coverflow/i }));
    expect(screen.getByText('Project 02')).toBeInTheDocument();
  });

  it('filters projects by technology stack and opens case study modal', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Next.js' }));
    expect(screen.getByText('Interactive Wedding Invitation Website')).toBeInTheDocument();
    expect(screen.queryByText('Student Attendance Management System')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'All' }));
    const caseStudyButtons = screen.getAllByRole('button', { name: /read case study/i });
    fireEvent.click(caseStudyButtons[0]);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /close project details/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('responds to interactive terminal commands including help, glitch, clear, and unknown', () => {
    render(<App />);

    const input = screen.getByLabelText(/visitor@praneet:~\$/i);
    fireEvent.change(input, { target: { value: 'help' } });
    fireEvent.submit(input.closest('form')!);
    expect(screen.getByText(/Available commands:/i)).toBeInTheDocument();

    fireEvent.change(input, { target: { value: 'glitch' } });
    fireEvent.submit(input.closest('form')!);
    expect(screen.getByText(/Letter Glitch background paused/i)).toBeInTheDocument();

    fireEvent.change(input, { target: { value: 'unknowncmd' } });
    fireEvent.submit(input.closest('form')!);
    expect(screen.getByText(/Command "unknowncmd" not recognized/i)).toBeInTheDocument();

    fireEvent.change(input, { target: { value: 'clear' } });
    fireEvent.submit(input.closest('form')!);
    expect(screen.queryByText(/Available commands:/i)).not.toBeInTheDocument();
  });

  it('validates contact form fields and blocks invalid submissions', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByText(/Please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a message/i)).toBeInTheDocument();
  });
});
