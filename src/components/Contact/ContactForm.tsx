import React, { useEffect, useRef, useState } from 'react';
import { Typography } from '@mui/material';
import {
	ArrowForward as ArrowForwardIcon,
	MailOutline as MailOutlineIcon
} from '@mui/icons-material';
import { useStyles } from '../../theme';
import services from '../../db/services.json';

const STEP_COUNT: number = 3;
const OTHER_TOPIC: string = 'Something else';
const TOPICS: string[] = [...services.map((service: any) => service.title), OTHER_TOPIC];

interface Props {
	/** A mailto: link, e.g. "mailto:you@example.com" */
	email: string,
	/** Preselects the topic, e.g. when arriving from a service's "Ask about this" link */
	initialTopic?: string
}

/** Three quick questions, then the visitor's mail app opens with the message filled in */
export const ContactForm: React.FC<Props> = ({ email, initialTopic }: Props): JSX.Element => {
	const classes: any = useStyles();
	const [step, setStep] = useState<number>(0);
	const [name, setName] = useState<string>('');
	const [topic, setTopic] = useState<string>(() => (initialTopic && TOPICS.includes(initialTopic) ? initialTopic : ''));
	const [message, setMessage] = useState<string>('');
	const [error, setError] = useState<string>('');
	const [done, setDone] = useState<boolean>(false);
	const stepRef = useRef<HTMLDivElement>(null);
	const hasMovedRef = useRef<boolean>(false);

	// Move focus into each new step, but not on first load (that would scroll the page)
	useEffect(() => {
		if (!hasMovedRef.current) {
			return;
		}
		stepRef.current?.querySelector<HTMLElement>('input, textarea, button')?.focus();
	}, [step, done]);

	const goTo = (nextStep: number): void => {
		hasMovedRef.current = true;
		setError('');
		setStep(nextStep);
	};

	const openMail = (): void => {
		const subject: string = `${topic} - ${name.trim()}`;
		const body: string = `${message.trim()}\n\n${name.trim()}`;
		const separator: string = email.includes('?') ? '&' : '?';
		window.location.href = `${email}${separator}subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
		hasMovedRef.current = true;
		setDone(true);
	};

	const onSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
		event.preventDefault();
		if (step === 0 && !name.trim()) {
			setError('Enter your name to continue');
		} else if (step === 1 && !topic) {
			setError('Pick one to continue');
		} else if (step === 2 && !message.trim()) {
			setError('Add a few words about what you need');
		} else if (step < STEP_COUNT - 1) {
			goTo(step + 1);
		} else {
			openMail();
		}
	};

	const pickTopic = (value: string): void => {
		setTopic(value);
		goTo(2);
	};

	const reset = (): void => {
		setName('');
		setTopic('');
		setMessage('');
		setDone(false);
		goTo(0);
	};

	const address: string = email.replace(/^mailto:/, '').split('?')[0];

	return (
		<div className={classes.panel}>
			<div className={classes.formTop}>
				<div className={classes.progress} aria-hidden='true'>
					{Array.from({ length: STEP_COUNT }, (_: unknown, index: number) => (
						<span
							key={index}
							className={`${classes.progressStep} ${done || index <= step ? classes.progressStepOn : ''}`}
						/>
					))}
				</div>
				<span className={classes.monoLabel}>
					{done ? 'Ready' : `Step ${step + 1}/${STEP_COUNT}`}
				</span>
			</div>

			{done ? (
				<div ref={stepRef} key='done' className={`${classes.formStep} ${classes.formDone}`}>
					<Typography className={classes.bodyText}>
						Your mail app should be opening with the message ready to send.
					</Typography>
					<Typography className={classes.contactAside} component='p'>
						Nothing happened? Email <a href={email}>{address}</a>
					</Typography>
					<button type='button' className={classes.textAction} onClick={reset}>
						Start over
					</button>
				</div>
			) : (
				<form onSubmit={onSubmit} noValidate>
					<div ref={stepRef} key={step} className={classes.formStep}>
						{step === 0 && (
							<>
								<label className={classes.fieldLabel} htmlFor='contact-name'>Your name</label>
								<input
									id='contact-name'
									className={classes.field}
									value={name}
									onChange={(event: React.ChangeEvent<HTMLInputElement>) => setName(event.target.value)}
									placeholder='Jane Doe'
									autoComplete='name'
								/>
							</>
						)}
						{step === 1 && (
							<>
								<span className={classes.fieldLabel} id='contact-topic'>What do you need?</span>
								<div className={classes.topicGrid} role='group' aria-labelledby='contact-topic'>
									{TOPICS.map((option: string) => (
										<button
											key={option}
											type='button'
											className={classes.topicOption}
											aria-pressed={topic === option}
											onClick={() => pickTopic(option)}
										>
											{option}
										</button>
									))}
								</div>
							</>
						)}
						{step === 2 && (
							<>
								<label className={classes.fieldLabel} htmlFor='contact-message'>Tell me a bit more</label>
								<textarea
									id='contact-message'
									className={classes.field}
									value={message}
									onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) => setMessage(event.target.value)}
									placeholder={'What you\'re after, any deadlines...'}
									rows={5}
								/>
							</>
						)}
						{error && (
							<p className={classes.fieldError} role='alert'>{error}</p>
						)}
					</div>
					<div className={classes.formActions}>
						<button type='submit' className={`${classes.ctaPrimary} ${classes.ctaBlock}`}>
							{step < STEP_COUNT - 1 ? 'continue' : 'open email'}
							{step < STEP_COUNT - 1
								? <ArrowForwardIcon className={classes.ctaArrow} />
								: <MailOutlineIcon className={classes.ctaArrow} />}
						</button>
						{step > 0 && (
							<button type='button' className={classes.textAction} onClick={() => goTo(step - 1)}>
								&larr; Back
							</button>
						)}
					</div>
				</form>
			)}
		</div>
	);
};
